import { useState } from 'react';
import productsData from '../data/products.json';
import type { Product } from '../types';

const products = productsData as Product[];
const STORAGE_KEY = 'bundle-system-v1';

function makeKey(productId: string, variantId?: string) {
    return variantId ? `${productId}::${variantId}` : productId;
}

function buildDefaultState() {
    const quantities: Record<string, number> = {};
    const activeVariant: Record<string, string> = {};

    for (const p of products) {
        if (p.variants && p.variants.length > 0) {
            activeVariant[p.id] = p.variants[0].id;
            quantities[makeKey(p.id, p.variants[0].id)] = p.defaultQty ?? 0;
        } else {
            quantities[makeKey(p.id)] = p.defaultQty ?? 0;
        }
    }
    return { quantities, activeVariant };
}

function loadFromStorage(): { quantities: Record<string, number>; activeVariant: Record<string, string> } | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const saved = JSON.parse(raw);
        if (saved.quantities && saved.activeVariant) return saved;
    } catch {
        // ignore
    }
    return null;
}

export function useBundleState() {
    const [quantities, setQuantities] = useState<Record<string, number>>(
        () => loadFromStorage()?.quantities ?? buildDefaultState().quantities
    );
    const [activeVariant, setActiveVariant] = useState<Record<string, string>>(
        () => loadFromStorage()?.activeVariant ?? buildDefaultState().activeVariant
    );
    // On mobile (< md = 768px) start fully collapsed; on tablet/desktop open cameras
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const [expandedStep, setExpandedStep] = useState<string | null>(
        isMobile ? null : 'cameras'
    );

    function getQty(productId: string, variantId?: string) {
        return quantities[makeKey(productId, variantId)] ?? 0;
    }

    function setQty(productId: string, variantId: string | undefined, qty: number) {
        const clamped = Math.max(0, qty);
        setQuantities((prev) => ({ ...prev, [makeKey(productId, variantId)]: clamped }));
    }

    function selectVariant(productId: string, variantId: string) {
        setActiveVariant((prev) => ({ ...prev, [productId]: variantId }));
    }

    function getProductTotalQty(productId: string) {
        const product = products.find((p) => p.id === productId);
        if (!product) return 0;
        if (product.variants && product.variants.length > 0) {
            return product.variants.reduce((sum, v) => sum + getQty(productId, v.id), 0);
        }
        return getQty(productId);
    }

    function isProductSelected(productId: string) {
        return getProductTotalQty(productId) > 0;
    }

    function stepSelectedCount(productIds: string[]) {
        return productIds.filter(isProductSelected).length;
    }

    function getReviewLines() {
        const lines: { productId: string; variantId?: string; label: string; variantLabel?: string; qty: number; product: Product }[] = [];
        for (const p of products) {
            if (p.variants && p.variants.length > 0) {
                for (const v of p.variants) {
                    const qty = getQty(p.id, v.id);
                    if (qty > 0) lines.push({ productId: p.id, variantId: v.id, label: p.title, variantLabel: v.label, qty, product: p });
                }
            } else {
                const qty = getQty(p.id);
                if (qty > 0) lines.push({ productId: p.id, label: p.title, qty, product: p });
            }
        }
        return lines;
    }

    function getTotals() {
        const lines = getReviewLines();
        const total = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);
        const compareTotal = lines.reduce(
            (sum, l) => sum + l.qty * (l.product.comparePrice ?? l.product.price),
            0
        );
        return { total, compareTotal, savings: compareTotal - total };
    }

    function saveForLater() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ quantities, activeVariant }));
    }
    function getReviewLinesByCategory() {
        const lines = getReviewLines();
        const grouped: Record<string, typeof lines> = {};
        for (const line of lines) {
            const category = line.product.category;
            if (!grouped[category]) grouped[category] = [];
            grouped[category].push(line);
        }
        return grouped;
    }

    return {
        quantities,
        activeVariant,
        expandedStep,
        setExpandedStep,
        getQty,
        setQty,
        selectVariant,
        getProductTotalQty,
        isProductSelected,
        stepSelectedCount,
        getReviewLines,
        getTotals,
        saveForLater,
        getReviewLinesByCategory,
    };
}
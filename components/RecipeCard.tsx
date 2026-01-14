import React, { useState } from 'react';
import { Recipe } from '../types';
import { Clock, ChefHat, Flame, IndianRupee, Leaf, ShoppingCart, HeartPulse, Music, Recycle, Globe, ExternalLink, Bookmark, Share2, X, Copy, Check, Wand2, Loader2, Sparkles, RotateCcw } from 'lucide-react';
import { editRecipeImage } from '../services/geminiService';

interface RecipeCardProps {
    recipe: Recipe;
    onCook: (recipe: Recipe) => void;
    expanded: boolean;
    onToggle: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onCook, expanded, onToggle }) => {
    const [isSaved, setIsSaved] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [copied, setCopied] = useState(false);

    // AI Food Stylist state
    const [showStylistOverlay, setShowStylistOverlay] = useState(false);
    const [stylistPrompt, setStylistPrompt] = useState('');
    const [isEditingImage, setIsEditingImage] = useState(false);
    const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
    const [editError, setEditError] = useState<string | null>(null);

    const handleBlinkitOrder = (e: React.MouseEvent) => {
        e.stopPropagation();
        alert(`Redirecting to Blinkit to order: ${recipe.missingIngredients.join(', ')}`);
    };

    const handleSave = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsSaved(!isSaved);
    };

    // Generate share content
    const shareTitle = `🍳 ${recipe.title} - SmartChef AI Recipe`;
    const shareText = `Check out this delicious ${recipe.title} recipe! 🥘\n\n${recipe.description}\n\n⏱️ ${recipe.cookingTimeMinutes} mins | 🔥 ${recipe.calories} kcal | 💪 ${recipe.difficulty}\n\nMade with SmartChef AI - Turn your fridge chaos into delicious meals!`;
    const shareUrl = window.location.href;

    // Handle native share (Web Share API)
    const handleNativeShare = async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: shareTitle,
                    text: shareText,
                    url: shareUrl,
                });
            } catch (err) {
                // User cancelled or share failed, show modal fallback
                if ((err as Error).name !== 'AbortError') {
                    setShowShareModal(true);
                }
            }
        } else {
            // Fallback for browsers that don't support Web Share API
            setShowShareModal(true);
        }
    };

    // Copy link to clipboard
    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(`${shareTitle}\n\n${shareText}\n\n${shareUrl}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    // Social media share URLs
    const shareLinks = {
        whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareTitle}\n\n${shareText}\n\n${shareUrl}`)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareTitle}\n\n${shareText}`)}&url=${encodeURIComponent(shareUrl)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareTitle)}`,
    };

    // Generate a high-quality food image URL using Pollinations.ai
    const query = recipe.imageQuery || `delicious indian food dish ${recipe.title}`;
    const originalImageUrl = `https://pollinations.ai/p/${encodeURIComponent(query + " professional food photography 4k cinematic lighting")}?width=800&height=600&seed=${recipe.id}&nologo=true`;

    // Use edited image if available, otherwise use original
    const displayImageUrl = editedImageUrl || originalImageUrl;

    // Convert image URL to base64 using canvas (handles CORS better)
    const urlToBase64 = async (url: string): Promise<string> => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous'; // Enable CORS

            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.naturalWidth || img.width;
                    canvas.height = img.naturalHeight || img.height;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) {
                        reject(new Error('Failed to get canvas context'));
                        return;
                    }
                    ctx.drawImage(img, 0, 0);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                    resolve(dataUrl);
                } catch (error) {
                    reject(error);
                }
            };

            img.onerror = () => {
                // If CORS fails, try with a proxy
                reject(new Error('Failed to load image'));
            };

            // Add cache buster to avoid browser caching issues
            const separator = url.includes('?') ? '&' : '?';
            img.src = `${url}${separator}_cb=${Date.now()}`;
        });
    };

    // Handle AI Food Stylist image editing
    const handleStyleImage = async () => {
        if (!stylistPrompt.trim()) return;

        setIsEditingImage(true);
        setEditError(null);

        try {
            let base64Image: string;

            // If we already have an edited image (base64), use it directly
            if (editedImageUrl && editedImageUrl.startsWith('data:')) {
                base64Image = editedImageUrl;
            } else {
                // Try to convert the URL to base64
                try {
                    base64Image = await urlToBase64(displayImageUrl);
                } catch (corsError) {
                    console.warn('CORS issue, using proxy fallback...');
                    // Use a CORS proxy as fallback
                    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(originalImageUrl)}`;
                    const response = await fetch(proxyUrl);
                    const blob = await response.blob();
                    base64Image = await new Promise((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onloadend = () => resolve(reader.result as string);
                        reader.onerror = reject;
                        reader.readAsDataURL(blob);
                    });
                }
            }

            // Call the Gemini API to edit the image
            const newImage = await editRecipeImage(base64Image, stylistPrompt);

            setEditedImageUrl(newImage);
            setStylistPrompt('');
            setShowStylistOverlay(false);
        } catch (error) {
            console.error('AI Food Stylist error:', error);
            setEditError('Failed to style image. Please try again.');
        } finally {
            setIsEditingImage(false);
        }
    };

    // Reset to original image
    const handleResetImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setEditedImageUrl(null);
        setEditError(null);
    };

    // Quick style presets
    const stylePresets = [
        'Make it look spicier 🌶️',
        'Add fresh garnish 🌿',
        'Warm golden lighting ☀️',
        'Add steam effect 💨',
        'Make it more vibrant 🎨',
    ];

    return (
        <div className={`relative group w-full glass-card rounded-3xl overflow-hidden shadow-2xl ${expanded ? 'mb-6 ring-1 ring-primary-500/50' : 'mb-4 hover:border-primary-500/30'}`}>

            {/* Image Area with Gradient Overlay */}
            <div className="h-48 w-full relative overflow-hidden" onClick={onToggle}>
                <img
                    src={displayImageUrl}
                    alt={recipe.title}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isEditingImage ? 'opacity-50' : ''}`}
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>

                {/* Loading Overlay during AI editing */}
                {isEditingImage && (
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-30">
                        <div className="relative">
                            <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
                            <Sparkles className="w-6 h-6 text-amber-400 absolute -top-2 -right-2 animate-pulse" />
                        </div>
                        <p className="text-white font-medium mt-3">AI Food Stylist working...</p>
                        <p className="text-slate-400 text-xs mt-1">{stylistPrompt}</p>
                    </div>
                )}

                {/* Edited Badge */}
                {editedImageUrl && !isEditingImage && (
                    <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2">
                        <span className="text-[10px] px-2 py-1 bg-purple-500/80 text-white font-bold rounded-full flex items-center gap-1 backdrop-blur-sm border border-purple-400/50">
                            <Wand2 size={10} /> AI Styled
                        </span>
                        <button
                            onClick={handleResetImage}
                            className="p-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 rounded-full backdrop-blur-sm border border-white/10 transition-colors"
                            aria-label="Reset to original image"
                        >
                            <RotateCcw size={12} />
                        </button>
                    </div>
                )}

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    className={`absolute top-3 left-3 z-20 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 group/save ${isSaved
                        ? 'bg-primary-500 text-white border-primary-400 shadow-[0_0_15px_rgba(249,115,22,0.5)] scale-110'
                        : 'bg-slate-900/60 text-slate-200 border-white/10 hover:bg-slate-900/80 hover:scale-105'
                        }`}
                    aria-label={isSaved ? "Unsave recipe" : "Save recipe"}
                >
                    <Bookmark
                        size={18}
                        className={`transition-transform duration-300 ${isSaved ? 'scale-100' : 'group-hover/save:scale-110'}`}
                        fill={isSaved ? "currentColor" : "none"}
                    />
                </button>

                {/* Share Button */}
                <button
                    onClick={handleNativeShare}
                    className="absolute top-3 left-14 z-20 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 bg-slate-900/60 text-slate-200 border-white/10 hover:bg-blue-500/80 hover:border-blue-400/50 hover:scale-105 hover:text-white group/share"
                    aria-label="Share recipe"
                >
                    <Share2
                        size={18}
                        className="transition-transform duration-300 group-hover/share:scale-110"
                    />
                </button>

                {/* AI Food Stylist Button (Magic Wand) */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowStylistOverlay(true);
                    }}
                    className="absolute top-3 left-[6.5rem] z-20 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 bg-slate-900/60 text-slate-200 border-white/10 hover:bg-purple-500/80 hover:border-purple-400/50 hover:scale-105 hover:text-white group/wand"
                    aria-label="AI Food Stylist"
                >
                    <Wand2
                        size={18}
                        className="transition-transform duration-300 group-hover/wand:scale-110 group-hover/wand:rotate-12"
                    />
                </button>

                {/* Floating Savings Badge - Prominent Money Display */}
                <div className="absolute top-3 right-3 flex flex-col items-end gap-2 z-10">
                    {/* Waste Badge (Secondary) */}
                    <div className="bg-slate-900/80 backdrop-blur-md text-slate-200 text-[10px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/10 shadow-sm">
                        <Leaf size={10} className="text-green-400" />
                        <span>{recipe.wasteSavedGrams}g saved</span>
                    </div>

                    {/* Money Badge (Primary) - Glowing Effect */}
                    <div className="relative group/badge">
                        <div className="absolute inset-0 bg-amber-500/20 blur-md rounded-full group-hover/badge:bg-amber-500/40 transition-all"></div>
                        <div className="relative bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl shadow-orange-900/30 border border-white/20">
                            <div className="bg-white/20 p-0.5 rounded-full">
                                <IndianRupee size={12} strokeWidth={2.5} />
                            </div>
                            <span>Saved ₹{recipe.moneySavedRupees}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card Content (Glassmorphism overlap) */}
            <div className="relative p-5 -mt-12">
                <div onClick={onToggle} className="cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                        <div className="flex gap-2 mb-1">
                            {recipe.tags.slice(0, 2).map((tag, i) => (
                                <span key={i} className="text-[9px] uppercase tracking-wider font-bold text-primary-400 bg-primary-500/10 px-1.5 py-0.5 rounded border border-primary-500/20">{tag}</span>
                            ))}
                        </div>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-white mb-2 leading-tight drop-shadow-md">
                        {recipe.title}
                    </h3>

                    <div className="flex items-center gap-4 text-slate-300 text-xs font-medium mb-3">
                        <div className="flex items-center gap-1.5 bg-slate-800/50 px-2 py-1 rounded-md border border-white/5">
                            <Clock size={12} className="text-primary-400" />
                            <span>{recipe.cookingTimeMinutes}m</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-slate-800/50 px-2 py-1 rounded-md border border-white/5">
                            <Flame size={12} className="text-primary-400" />
                            <span>{recipe.calories} kcal</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-slate-800/50 px-2 py-1 rounded-md border border-white/5">
                            <ChefHat size={12} className="text-primary-400" />
                            <span>{recipe.difficulty}</span>
                        </div>
                    </div>
                </div>

                {/* Expanded Details */}
                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${expanded ? 'max-h-[1400px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                    <div className="pt-4 border-t border-white/10">

                        {/* Vibe & Leftover Tips */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                            {recipe.playlistSuggestion && (
                                <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Music className="text-indigo-400" size={12} />
                                        <span className="text-[10px] text-indigo-300 uppercase font-bold">Vibe</span>
                                    </div>
                                    <p className="text-xs text-white/80 truncate">{recipe.playlistSuggestion}</p>
                                </div>
                            )}
                            {recipe.leftoverTip && (
                                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Recycle className="text-emerald-400" size={12} />
                                        <span className="text-[10px] text-emerald-300 uppercase font-bold">Leftovers</span>
                                    </div>
                                    <p className="text-xs text-white/80 line-clamp-1">{recipe.leftoverTip}</p>
                                </div>
                            )}
                        </div>

                        {/* Health Tip */}
                        {recipe.healthTip && (
                            <div className="mb-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 flex gap-3 items-start">
                                <HeartPulse className="text-blue-400 flex-shrink-0 mt-0.5" size={16} />
                                <p className="text-xs text-blue-100 leading-relaxed italic">"{recipe.healthTip}"</p>
                            </div>
                        )}

                        {/* Ingredients */}
                        <div className="mb-6">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">You Have</h4>
                            <div className="flex flex-wrap gap-2">
                                {recipe.ingredientsUsed.map((ing, i) => (
                                    <span key={i} className="text-xs text-slate-200 bg-white/5 px-2 py-1 rounded border border-white/10">{ing}</span>
                                ))}
                            </div>
                            {recipe.missingIngredients.length > 0 && (
                                <>
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3 mt-4">Missing</h4>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {recipe.missingIngredients.map((ing, i) => (
                                            <span key={i} className="text-xs text-slate-400 bg-slate-900/50 px-2 py-1 rounded border border-white/5">{ing}</span>
                                        ))}
                                    </div>
                                    <button
                                        onClick={handleBlinkitOrder}
                                        className="w-full py-2.5 bg-yellow-400/90 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/20"
                                    >
                                        <ShoppingCart size={14} /> Get items via Blinkit
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Sources & Grounding */}
                        {recipe.sources && recipe.sources.length > 0 && (
                            <div className="mb-6 pt-3 border-t border-white/5">
                                <div className="flex items-center gap-2 mb-2">
                                    <Globe size={12} className="text-blue-400" />
                                    <h4 className="text-[10px] font-bold text-blue-300 uppercase tracking-wide">Verified Sources (Pricing & Trends)</h4>
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    {recipe.sources.slice(0, 3).map((source, idx) => {
                                        let hostname = source;
                                        try { hostname = new URL(source).hostname.replace('www.', ''); } catch (e) { }
                                        return (
                                            <a
                                                key={idx}
                                                href={source}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-[10px] text-slate-400 hover:text-white hover:underline transition-colors group/link"
                                            >
                                                <ExternalLink size={10} className="text-slate-600 group-hover/link:text-blue-400" />
                                                {hostname}
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <button
                            onClick={() => onCook(recipe)}
                            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-orange-600 text-white font-bold hover:from-primary-500 hover:to-orange-500 transition-all shadow-lg shadow-orange-900/40 flex items-center justify-center gap-2 text-sm"
                        >
                            <ChefHat size={16} /> START COOKING
                        </button>
                    </div>
                </div>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setShowShareModal(false)}
                >
                    <div
                        className="bg-slate-900 rounded-2xl border border-slate-700 p-6 max-w-sm w-full shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-white">Share Recipe</h3>
                            <button
                                onClick={() => setShowShareModal(false)}
                                className="p-1 hover:bg-slate-800 rounded-lg transition-colors"
                            >
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>

                        <p className="text-sm text-slate-400 mb-4">{recipe.title}</p>

                        {/* Social Share Buttons */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            <a
                                href={shareLinks.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-2 p-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 rounded-xl transition-colors"
                            >
                                <span className="text-2xl">💬</span>
                                <span className="text-xs text-green-400 font-medium">WhatsApp</span>
                            </a>
                            <a
                                href={shareLinks.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-2 p-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-xl transition-colors"
                            >
                                <span className="text-2xl">𝕏</span>
                                <span className="text-xs text-blue-400 font-medium">Twitter</span>
                            </a>
                            <a
                                href={shareLinks.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-2 p-3 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 rounded-xl transition-colors"
                            >
                                <span className="text-2xl">📘</span>
                                <span className="text-xs text-indigo-400 font-medium">Facebook</span>
                            </a>
                        </div>

                        {/* Copy Link Button */}
                        <button
                            onClick={handleCopyLink}
                            className={`w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${copied
                                ? 'bg-green-600 text-white'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                }`}
                        >
                            {copied ? (
                                <>
                                    <Check size={18} />
                                    Copied to clipboard!
                                </>
                            ) : (
                                <>
                                    <Copy size={18} />
                                    Copy Link
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {/* AI Food Stylist Overlay Modal */}
            {showStylistOverlay && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setShowStylistOverlay(false)}
                >
                    <div
                        className="bg-slate-900 rounded-2xl border border-purple-500/30 p-6 max-w-sm w-full shadow-2xl shadow-purple-500/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-purple-500/20 rounded-lg">
                                    <Wand2 size={20} className="text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white">AI Food Stylist</h3>
                                    <p className="text-[10px] text-purple-300 uppercase tracking-wider">Powered by Gemini</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowStylistOverlay(false)}
                                className="p-1 hover:bg-slate-800 rounded-lg transition-colors"
                            >
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>

                        <p className="text-sm text-slate-400 mb-3">
                            Describe how you want to style "{recipe.title}"
                        </p>

                        {/* Error Display */}
                        {editError && (
                            <div className="mb-3 p-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-xs">
                                {editError}
                            </div>
                        )}

                        {/* Prompt Input */}
                        <div className="relative mb-4">
                            <input
                                type="text"
                                value={stylistPrompt}
                                onChange={(e) => setStylistPrompt(e.target.value)}
                                placeholder="e.g., Make it look spicier, add garnish..."
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50"
                                onKeyDown={(e) => e.key === 'Enter' && !isEditingImage && handleStyleImage()}
                                disabled={isEditingImage}
                            />
                        </div>

                        {/* Quick Style Presets */}
                        <div className="mb-4">
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-2">Quick Styles</p>
                            <div className="flex flex-wrap gap-2">
                                {stylePresets.map((preset) => (
                                    <button
                                        key={preset}
                                        onClick={() => setStylistPrompt(preset)}
                                        disabled={isEditingImage}
                                        className="text-xs px-3 py-1.5 bg-slate-800 hover:bg-purple-500/20 text-slate-300 hover:text-purple-300 rounded-lg border border-slate-700 hover:border-purple-500/30 transition-colors disabled:opacity-50"
                                    >
                                        {preset}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Apply Button */}
                        <button
                            onClick={handleStyleImage}
                            disabled={!stylistPrompt.trim() || isEditingImage}
                            className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isEditingImage ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Styling...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={18} />
                                    Apply Magic ✨
                                </>
                            )}
                        </button>

                        <p className="text-center text-[10px] text-slate-600 mt-3">
                            Uses Gemini 2.0 Flash Image AI to transform your dish photo
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RecipeCard;
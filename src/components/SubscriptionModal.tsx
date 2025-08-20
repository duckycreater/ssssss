import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Star, Zap, Crown, Building, Sparkles } from 'lucide-react';
import { User, SubscriptionPlan } from '../types';
import { STRIPE_PRODUCTS, formatPrice } from '../stripe-config';
import { createCheckoutSession } from '../utils/stripe';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onUpgrade: (planId: string) => void;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose, user, onUpgrade }) => {
  const [selectedPlan, setSelectedPlan] = useState<string>(user.subscriptionStatus);
  const [loading, setLoading] = useState(false);

  // Group products by name and get the latest version
  const uniqueProducts = STRIPE_PRODUCTS.reduce((acc, product) => {
    const existing = acc.find(p => p.name === product.name);
    if (!existing || product.price > existing.price) {
      return [...acc.filter(p => p.name !== product.name), product];
    }
    return acc;
  }, [] as typeof STRIPE_PRODUCTS);

  const handleUpgrade = async (product: typeof STRIPE_PRODUCTS[0]) => {
    setLoading(true);
    try {
      const successUrl = `${window.location.origin}/subscription-success`;
      const cancelUrl = `${window.location.origin}/subscription-cancel`;
      
      const { url } = await createCheckoutSession(
        product.priceId,
        successUrl,
        cancelUrl,
        product.mode
      );
      
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
      alert('Failed to start checkout process. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'free': return <Sparkles className="h-6 w-6" />;
      case 'starter': return <Star className="h-6 w-6" />;
      case 'pro': return <Crown className="h-6 w-6" />;
      case 'enterprise': return <Building className="h-6 w-6" />;
      default: return <Zap className="h-6 w-6" />;
    }
  };

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'free': return 'from-gray-500 to-gray-600';
      case 'starter': return 'from-blue-500 to-blue-600';
      case 'pro': return 'from-purple-500 to-purple-600';
      case 'enterprise': return 'from-indigo-500 to-indigo-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };


  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl p-8 max-w-6xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-duolingo-gray-800">Choose Your Plan</h2>
            <p className="text-duolingo-gray-600 mt-2">Unlock powerful AI features and advanced analytics</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-duolingo-gray-500 hover:text-duolingo-gray-700 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>


        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {uniqueProducts.map((product) => {
            const isCurrentPlan = product.name.toLowerCase() === user.subscriptionStatus;
            const isSelected = product.name.toLowerCase() === selectedPlan;

            return (
              <motion.div
                key={product.id}
                whileHover={{ y: -5 }}
                className={`relative bg-white rounded-2xl border-2 p-6 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-duolingo-green shadow-lg scale-105'
                    : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'
                } ${product.popular ? 'ring-2 ring-duolingo-green ring-opacity-50' : ''}`}
                onClick={() => setSelectedPlan(product.name.toLowerCase())}
              >
                {product.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-duolingo-green text-white px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}

                {isCurrentPlan && (
                  <div className="absolute -top-3 right-4">
                    <span className="bg-duolingo-blue text-white px-3 py-1 rounded-full text-xs font-bold">
                      Current
                    </span>
                  </div>
                )}

                <div className={`bg-gradient-to-r ${getPlanColor(product.name.toLowerCase())} p-3 rounded-xl mb-4 inline-block`}>
                  {getPlanIcon(product.name.toLowerCase())}
                </div>

                <h3 className="text-xl font-bold text-duolingo-gray-800 mb-2">{product.name}</h3>
                <p className="text-duolingo-gray-600 text-sm mb-4">{product.description}</p>

                <div className="mb-6">
                  {product.price === 0 ? (
                    <span className="text-3xl font-bold text-duolingo-gray-800">Free</span>
                  ) : (
                    <>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-duolingo-gray-800">
                          {formatPrice(product.price, product.currency)}
                        </span>
                        <span className="text-duolingo-gray-600 ml-1">/month</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  {/* Feature list based on product tier */}
                  {product.name === 'Starter' && (
                    <>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>15 pitches/month</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>200 AI tokens/month</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Basic analytics</span>
                      </div>
                    </>
                  )}
                  {product.name === 'Pro' && (
                    <>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>50 pitches/month</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>1000 AI tokens/month</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Advanced analytics</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>AI coaching</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Market insights</span>
                      </div>
                    </>
                  )}
                  {product.name === 'Enterprise' && (
                    <>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Unlimited pitches</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>5000 AI tokens/month</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Advanced analytics</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>AI coaching</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Team collaboration</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-duolingo-green mr-2" />
                        <span>Priority support</span>
                      </div>
                    </>
                  )}
                </div>

                {!isCurrentPlan && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpgrade(product);
                    }}
                    disabled={loading}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      product.price === 0
                        ? 'bg-duolingo-gray-200 text-duolingo-gray-700 hover:bg-duolingo-gray-300'
                        : 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {loading ? 'Processing...' : product.price === 0 ? 'Select Free' : 'Upgrade'}
                  </motion.button>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Secure Payment Notice */}
        <div className="bg-duolingo-blue/10 rounded-2xl p-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Sparkles className="h-5 w-5 text-duolingo-blue" />
            <span className="font-bold text-duolingo-blue">Secure Payment</span>
          </div>
          <p className="text-sm text-duolingo-gray-600">
            All payments are processed securely through Stripe. Your payment information is never stored on our servers.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SubscriptionModal;
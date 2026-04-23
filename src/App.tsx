/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Landmark, Delete, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [pin, setPin] = useState<string>("");
  const maxPinLength = 4;

  const handleNumberClick = (num: string) => {
    if (pin.length < maxPinLength) {
      setPin((prev) => prev + num);
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleConfirm = () => {
    if (pin.length === maxPinLength) {
      alert(`PIN Entered: ${pin}`);
      // Add logic for real authentication here
    }
  };

  const buttons = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center w-full max-w-[400px] bg-surface p-10 rounded-3xl border border-border shadow-card"
        id="pin-container"
      >
        {/* Header Section */}
        <div className="flex flex-col items-center mb-10 text-center" id="header-section">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-minimal"
          >
            <Landmark className="text-white w-7 h-7" id="landmark-icon" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight text-primary" id="app-title">
            Kas Musholla
          </span>
        </div>

        <h1 className="text-sm font-medium mb-8 text-secondary uppercase tracking-widest text-center" id="instruction-text">
          Enter PIN
        </h1>

        {/* PIN Indicators */}
        <div 
          aria-label="PIN Entry Progress" 
          className="flex gap-4 mb-12" 
          role="group"
          id="pin-indicators"
        >
          {Array.from({ length: maxPinLength }).map((_, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                backgroundColor: i < pin.length ? "var(--color-primary)" : "var(--color-border)",
                scale: i < pin.length ? 1.2 : 1,
              }}
              className="w-3 h-3 rounded-full transition-all duration-200"
              id={`dot-${i}`}
            />
          ))}
        </div>

        {/* Keypad Grid */}
        <div className="grid grid-cols-3 gap-4 w-full px-2" id="keypad">
          {buttons.map((num) => (
            <button
              key={num}
              onClick={() => handleNumberClick(num)}
              className="w-16 h-16 mx-auto keypad-button text-xl font-semibold text-primary focus:outline-none"
              id={`btn-${num}`}
            >
              {num}
            </button>
          ))}
          
          {/* Action Buttons */}
          <button 
            aria-label="Backspace" 
            onClick={handleBackspace}
            className="w-16 h-16 mx-auto keypad-button text-secondary focus:outline-none"
            id="btn-backspace"
          >
            <Delete className="w-6 h-6" />
          </button>
          
          <button
            onClick={() => handleNumberClick("0")}
            className="w-16 h-16 mx-auto keypad-button text-xl font-semibold text-primary focus:outline-none"
            id="btn-0"
          >
            0
          </button>

          <button 
            aria-label="Confirm PIN" 
            onClick={handleConfirm}
            className={`w-16 h-16 mx-auto keypad-button transition-colors duration-200 focus:outline-none 
              ${pin.length === maxPinLength ? 'text-primary bg-accent shadow-minimal' : 'text-border cursor-not-allowed opacity-50'}`}
            id="btn-confirm"
          >
            <CheckCircle className="w-8 h-8" />
          </button>
        </div>

        {/* Footer Info */}
        <div className="mt-10 text-[10px] font-bold text-secondary/30 uppercase tracking-[0.2em]">
          Secure Access • Aether
        </div>
      </motion.main>
    </div>
  );
}

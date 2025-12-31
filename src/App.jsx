import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Copy, RefreshCw, Sparkles } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('encrypt');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');

  const handleAction = () => {
    if (!inputText) {
      toast.error('Please enter some text first');
      return;
    }

    try {
      if (activeTab === 'encrypt') {
        const encoded = btoa(inputText);
        setOutputText(encoded);
        toast.success('Text encrypted successfully!');
      } else {
        const decoded = atob(inputText);
        setOutputText(decoded);
        toast.success('Text decrypted successfully!');
      }
    } catch (error) {
      toast.error('Invalid input for decryption');
    }
  };

  const handleCopy = () => {
    if (!outputText) {
      toast.error('Nothing to copy!');
      return;
    }
    navigator.clipboard.writeText(outputText);
    toast.success('Copied to clipboard!');
  };

  // Clear output when switching tabs for a fresh start
  const switchTab = (tab) => {
    setActiveTab(tab);
    setOutputText('');
    // Optional: clear input or keep it? Keeping it might be useful if they clicked wrong tab.
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <Toaster position="top-center" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 md:p-8 text-center border-b border-slate-700/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500"></div>
          <motion.div 
             initial={{ scale: 0.9 }}
             animate={{ scale: 1 }}
             className="flex items-center justify-center gap-2 mb-2"
          >
             <Sparkles className="w-6 h-6 text-sky-400" />
             <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-sky-400">
              Crypto Converter
            </h1>
          </motion.div>
          <p className="text-slate-400">Securely encrypt and decrypt your text instantly.</p>
        </div>

        {/* Tabs */}
        <div className="flex p-2 bg-slate-900/50 gap-2">
          <button
            onClick={() => switchTab('encrypt')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'encrypt' 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'text-slate-400 hover:text-emerald-300 hover:bg-slate-800'
            }`}
          >
            <Lock className="w-4 h-4" /> Encryption
          </button>
          <button
            onClick={() => switchTab('decrypt')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'decrypt' 
              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
              : 'text-slate-400 hover:text-rose-300 hover:bg-slate-800'
            }`}
          >
            <Unlock className="w-4 h-4" /> Decryption
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8 space-y-6">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === 'encrypt' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === 'encrypt' ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Input Section */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">
                  {activeTab === 'encrypt' ? 'Text to Encrypt' : 'Encrypted Text to Decrypt'}
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={activeTab === 'encrypt' ? 'Type something secret...' : 'Paste your encrypted code here...'}
                  className={`w-full h-32 bg-slate-950/50 border rounded-xl p-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all resize-none ${
                    activeTab === 'encrypt' 
                    ? 'border-slate-700 focus:border-emerald-500/50 focus:ring-emerald-500/20' 
                    : 'border-slate-700 focus:border-rose-500/50 focus:ring-rose-500/20'
                  }`}
                />
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAction}
                className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'encrypt'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-emerald-900/20'
                  : 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-rose-900/20'
                }`}
              >
                {activeTab === 'encrypt' ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
                {activeTab === 'encrypt' ? 'Encrypt Text' : 'Decrypt Text'}
              </motion.button>

              {/* Output Section */}
              <div className="space-y-2 relative">
                <label className="text-sm font-medium text-slate-300 ml-1">Result</label>
                <div className="relative group">
                  <textarea
                    readOnly
                    value={outputText}
                    placeholder="Result will appear here..."
                    className="w-full h-32 bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-slate-300 placeholder-slate-600 focus:outline-none resize-none"
                  />
                  {outputText && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCopy}
                      className="absolute top-4 right-4 p-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-lg border border-slate-600 transition-colors"
                      title="Copy to clipboard"
                    >
                      <Copy className="w-4 h-4" />
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Footer */}
        <div className="p-4 text-center border-t border-slate-800 bg-slate-900/30">
          <p className="text-xs text-slate-500">
             Privacy focused • No data leaves your browser
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default App;

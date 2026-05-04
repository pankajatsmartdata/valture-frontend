import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-800 font-sans selection:bg-stone-300">
      {/* Navigation */}
      <nav className="fixed w-full backdrop-blur-md bg-[#FDFBF7]/80 border-b border-stone-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold bg-gradient-to-r from-stone-800 to-stone-600 bg-clip-text text-transparent flex items-center gap-2">
            <svg className="w-6 h-6 text-stone-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Valture
          </div>
          <Link href="/" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">
            Back to Root
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-stone-200/50 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-stone-900">
            Next-Generation <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-stone-600 via-stone-500 to-stone-400">
              Data Engineering
            </span>
          </h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Automate and optimize your data pipeline with LLM-powered decision making.
            Intelligently identify PII, features, and target columns in seconds.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/processing" className="px-8 py-3 bg-stone-900 text-[#FDFBF7] font-semibold rounded-full hover:bg-stone-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-stone-900/20">
              Get Started
            </Link>
            <button className="px-8 py-3 bg-white text-stone-800 font-semibold rounded-full border border-stone-200 hover:bg-stone-50 transition-all shadow-sm">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Pipeline & LLM Suggestions Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Intelligent Pipeline Suggestions</h2>
            <p className="text-stone-600 text-lg">Our LLM engine automatically analyzes your dataset to provide actionable insights.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* PII Detection */}
            <div className="p-8 rounded-3xl bg-white border border-stone-200 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-200/50 transition-all group cursor-default">
              <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center mb-6 text-stone-700 group-hover:scale-110 group-hover:bg-stone-200 transition-all">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-900">PII Column Detection</h3>
              <p className="text-stone-600 leading-relaxed">
                Automatically identify Personally Identifiable Information (PII) such as emails, SSNs, and phone numbers. The LLM suggests masking or dropping these columns to ensure compliance and data privacy.
              </p>
            </div>

            {/* Feature Selection */}
            <div className="p-8 rounded-3xl bg-white border border-stone-200 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-200/50 transition-all group cursor-default">
              <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center mb-6 text-stone-700 group-hover:scale-110 group-hover:bg-stone-200 transition-all">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-900">Feature Engineering</h3>
              <p className="text-stone-600 leading-relaxed">
                Highlight the most relevant feature columns for your predictive modeling. The engine drops low-variance, highly correlated, or irrelevant data points to optimize model performance.
              </p>
            </div>

            {/* Target Identification */}
            <div className="p-8 rounded-3xl bg-white border border-stone-200 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-200/50 transition-all group cursor-default">
              <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center mb-6 text-stone-700 group-hover:scale-110 group-hover:bg-stone-200 transition-all">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-900">Target Selection</h3>
              <p className="text-stone-600 leading-relaxed">
                Determine the optimal target variable based on the dataset's domain context. The LLM understands your raw data schema and predicts what you're likely trying to forecast or classify.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Model Selection Section */}
      <section className="py-24 px-6 bg-[#F5F2EB] border-y border-stone-200">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 w-full relative">
            <div className="absolute -inset-4 bg-white/50 blur-2xl rounded-full opacity-50"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl border border-stone-200 p-8 shadow-xl shadow-stone-200/50">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-stone-200">
                <span className="font-mono text-sm text-stone-500 uppercase tracking-wider">Analysis Result</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold border border-green-200">READY</span>
              </div>
              <div className="space-y-6 font-mono text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-stone-500">Data Type:</span>
                  <span className="text-stone-800 font-medium text-right">Tabular (1.2M rows, 45 cols)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-stone-500">Target Type:</span>
                  <span className="text-stone-800 font-medium text-right">Binary Classification</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 bg-stone-100 rounded-xl border border-stone-300 shadow-sm">
                  <span className="text-stone-600">Recommended Model:</span>
                  <span className="text-stone-900 font-bold text-right text-base">XGBoost Classifier</span>
                </div>
                <div className="mt-6 p-4 border-l-2 border-stone-800 bg-stone-50 rounded-r-xl">
                  <p className="text-stone-700 italic text-sm leading-relaxed">
                    "Given the moderate dimensionality, presence of categorical features, and non-linear relationships detected, a gradient boosting approach will yield the best tradeoff between predictive performance and training efficiency."
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-stone-900">Smart Model Routing</h2>
              <p className="text-stone-600 text-lg leading-relaxed">
                Based on the characteristics of your dataset—like categorical vs. continuous targets, dataset size, and sparsity—our system dynamically recommends the optimal machine learning model architecture.
              </p>
            </div>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-stone-200 hover:shadow-sm">
                <div className="mt-1 w-8 h-8 shrink-0 rounded-full bg-stone-800 flex items-center justify-center text-[#FDFBF7] shadow-md">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="text-stone-900 text-lg block mb-1">Classification Tasks</strong>
                  <p className="text-stone-600">Suggestions range from XGBoost and Random Forests for tabular data, to deep neural networks for complex patterns.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-stone-200 hover:shadow-sm">
                <div className="mt-1 w-8 h-8 shrink-0 rounded-full bg-stone-800 flex items-center justify-center text-[#FDFBF7] shadow-md">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="text-stone-900 text-lg block mb-1">Regression Tasks</strong>
                  <p className="text-stone-600">Automated selection between Ridge/Lasso, Gradient Boosting Regressors, or specialized time-series models like Prophet.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-stone-200 hover:shadow-sm">
                <div className="mt-1 w-8 h-8 shrink-0 rounded-full bg-stone-800 flex items-center justify-center text-[#FDFBF7] shadow-md">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="text-stone-900 text-lg block mb-1">Clustering & Anomalies</strong>
                  <p className="text-stone-600">Unsupervised recommendations like K-Means, DBSCAN, or Isolation Forests based on data distribution.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xl font-bold text-stone-400">Valture</div>
          <p className="text-stone-500 text-sm">© 2026 Valture AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

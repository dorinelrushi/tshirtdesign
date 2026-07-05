import React, { useState } from "react";

export default function QuoteSection({ t, lang }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    quantity: "50",
    garmentType: "tshirt",
    notes: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert(lang === "en" ? "Please fill in your name and email." : "Ju lutem plotësoni emrin dhe emailin tuaj.");
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <section id="quote-section" className="py-20 lg:py-32 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
          
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{t.quote_title}</h3>
            <p className="text-sm text-zinc-400 mt-2">{t.quote_subtitle}</p>
          </div>

          {formSubmitted ? (
            <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-2xl p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white">{t.success_title}</h4>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                {t.success_desc1}<span className="text-indigo-300 font-bold">{formData.name}</span>{t.success_desc2}<span className="text-indigo-300 font-bold">{formData.email}</span>{t.success_desc3}
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">{t.form_name}</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={t.form_name_placeholder}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">{t.form_email}</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t.form_email_placeholder}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">{t.form_qty}</label>
                  <select
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none transition cursor-pointer"
                  >
                    <option value="12-24">{t.form_qty_opt1}</option>
                    <option value="25-49">{t.form_qty_opt2}</option>
                    <option value="50">{t.form_qty_opt3}</option>
                    <option value="100-249">{t.form_qty_opt4}</option>
                    <option value="250">{t.form_qty_opt5}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">{t.form_garment}</label>
                  <select
                    name="garmentType"
                    value={formData.garmentType}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none transition cursor-pointer"
                  >
                    <option value="tshirt">{t.blank1_title}</option>
                    <option value="hoodie">{t.blank2_title}</option>
                    <option value="crewneck">{t.blank3_title}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">{t.form_notes}</label>
                <textarea
                  name="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder={t.form_notes_placeholder}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition duration-200 cursor-pointer text-sm"
                >
                  {t.form_submit}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}

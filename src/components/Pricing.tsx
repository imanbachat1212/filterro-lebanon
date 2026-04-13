import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingDown, DollarSign, MessageCircle } from "lucide-react";
import { useLang } from "../contexts/LanguageContext";

const WA_LINK =
  "https://wa.me/96103589196?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D9%81%D9%84%D8%A7%D8%AA%D8%B1%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20RO";

export default function Pricing() {
  const { t, isRTL } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="pricing"
      dir={isRTL ? "rtl" : "ltr"}
      className="py-20 md:py-28 bg-slate-50"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className={`inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold mb-4 ${isRTL ? "font-arabic" : ""}`}
          >
            {t("pricing.badge")}
          </span>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 ${isRTL ? "font-arabic" : ""}`}
          >
            {t("pricing.title")}
          </h2>
          <p
            className={`text-lg text-slate-600 max-w-2xl mx-auto ${isRTL ? "font-arabic" : ""}`}
          >
            {t("pricing.sub")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Comparison table */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
          >
            {/* Table header */}
            <div className="grid grid-cols-3 text-center">
              <div className="py-4 px-3 bg-white border-b border-r border-slate-100" />
              <div className="py-4 px-3 bg-red-50 border-b border-r border-slate-100">
                <div
                  className={`font-bold text-red-600 text-sm ${isRTL ? "font-arabic" : ""}`}
                >
                  {t("pricing.bottled")}
                </div>
                <div className="text-2xl mt-1">🪣</div>
              </div>
              <div className="py-4 px-3 bg-sky-600 border-b border-slate-100">
                <div
                  className={`font-bold text-white text-sm ${isRTL ? "font-arabic" : ""}`}
                >
                  {t("pricing.ro")}
                </div>
                <div className="text-2xl mt-1">💧</div>
              </div>
            </div>

            {/* Rows */}
            {[
              {
                label: isRTL ? "التكلفة الشهرية" : "Monthly Cost",
                bottled: isRTL ? "80$+" : "$80+",
                ro: isRTL ? "5$" : "$5",
                roClass: "text-emerald-600 font-extrabold",
              },
              {
                label: isRTL ? "تكلفة السنة الأولى" : "Year 1 Cost",
                bottled: isRTL ? "960$+" : "$960+",
                ro: isRTL ? "300$" : "$300",
                roClass: "text-emerald-600 font-extrabold",
              },
              {
                label: isRTL ? "تكلفة السنة الثانية" : "Year 2 Cost",
                bottled: isRTL ? "960$+" : "$960+",
                ro: isRTL ? "60$" : "$60",
                roClass: "text-emerald-600 font-extrabold",
              },
              {
                label: isRTL ? "جودة المياه" : "Water Quality",
                bottled: isRTL ? "متغيرة" : "Variable",
                ro: isRTL ? "99.9% نقاء" : "99.9% Pure",
                roClass: "text-emerald-600 font-bold",
              },
              {
                label: isRTL ? "النفايات البلاستيكية" : "Plastic Waste",
                bottled: isRTL ? "مئات/شهر" : "Hundreds/mo",
                ro: isRTL ? "صفر" : "Zero",
                roClass: "text-emerald-600 font-bold",
              },
            ].map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 text-center border-b border-slate-100 last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}
              >
                <div
                  className={`py-3.5 px-3 text-left text-sm font-semibold text-slate-700 border-r border-slate-100 ${isRTL ? "text-right font-arabic" : ""}`}
                >
                  {row.label}
                </div>
                <div className="py-3.5 px-3 text-sm text-red-500 font-semibold border-r border-slate-100">
                  {row.bottled}
                </div>
                <div className={`py-3.5 px-3 text-sm ${row.roClass}`}>
                  {row.ro}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Savings highlight */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Big savings card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-white">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-white/10" />
              <div className="relative">
                <TrendingDown className="w-10 h-10 mb-4 opacity-80" />
                <div
                  className={`text-4xl font-extrabold mb-1 ${isRTL ? "font-arabic" : ""}`}
                >
                  {isRTL ? "وفِّر 900$+" : "$900+ saved"}
                </div>
                <div
                  className={`text-lg text-white/80 mb-4 ${isRTL ? "font-arabic" : ""}`}
                >
                  {isRTL
                    ? "في السنة الثانية وما بعدها"
                    : "in year 2 and beyond"}
                </div>
                <div
                  className={`inline-block px-3 py-1.5 rounded-full bg-white/20 text-sm font-semibold ${isRTL ? "font-arabic" : ""}`}
                >
                  {t("pricing.roi")}
                </div>
              </div>
            </div>

            {/* ROI timeline */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div
                className={`flex items-center gap-3 mb-4 ${isRTL ? "flex-row-reverse" : ""}`}
              >
                <DollarSign className="w-5 h-5 text-sky-600" />
                <h3
                  className={`font-bold text-slate-800 ${isRTL ? "font-arabic" : ""}`}
                >
                  {isRTL ? "الجدول الزمني للعائد" : "ROI Timeline"}
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  {
                    month: isRTL ? "الشهر 1-3" : "Month 1-3",
                    desc: isRTL
                      ? "تركيب واستمتاع بمياه نقية"
                      : "Installation & pure water enjoyment",
                    color: "bg-sky-100 text-sky-700",
                  },
                  {
                    month: isRTL ? "الشهر 4-6" : "Month 4-6",
                    desc: isRTL
                      ? "توفير 70$+ شهرياً مقارنةً بالزجاجات"
                      : "Saving $70+ monthly vs. bottles",
                    color: "bg-emerald-100 text-emerald-700",
                  },
                  {
                    month: isRTL ? "الشهر 6-12" : "Month 6-12",
                    desc: isRTL
                      ? "استرداد الاستثمار بالكامل"
                      : "Full investment recovered",
                    color: "bg-violet-100 text-violet-700",
                  },
                  {
                    month: isRTL ? "السنة 2+" : "Year 2+",
                    desc: isRTL
                      ? "توفير صافٍ 900$+ سنوياً"
                      : "Net savings $900+ per year",
                    color: "bg-amber-100 text-amber-700",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    <span
                      className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold ${item.color} ${isRTL ? "font-arabic" : ""}`}
                    >
                      {item.month}
                    </span>
                    <span
                      className={`text-sm text-slate-600 ${isRTL ? "font-arabic" : ""}`}
                    >
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Finance option */}
            <div
              className={`flex items-center gap-3 p-4 rounded-2xl bg-sky-50 border border-sky-100 ${isRTL ? "flex-row-reverse" : ""}`}
            >
              <MessageCircle className="w-5 h-5 text-sky-600 flex-shrink-0" />
              <p
                className={`text-sm text-sky-800 font-semibold ${isRTL ? "font-arabic" : ""}`}
              >
                {t("pricing.finance")}
              </p>
            </div>

            {/* CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold text-lg shadow-lg shadow-sky-200 hover:shadow-xl hover:-translate-y-0.5 transition-all ${isRTL ? "flex-row-reverse font-arabic" : ""}`}
            >
              <MessageCircle className="w-5 h-5" />
              {isRTL ? "احصل على عرض سعر" : "Get a Price Quote"}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

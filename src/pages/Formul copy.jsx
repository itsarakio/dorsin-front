import React from "react";
import MyTable from "../components/Blog/myTable";
import MyCategories from "../components/Blog/MyCategories";
import MySteps from "../components/Blog/MySteps";
import Highlight from "../components/Blog/Highlights";

const steps = [
  { title: "گرم کردن فاز روغنی", description: "موم‌ها و روغن‌ها..." },
  { title: "آماده‌سازی فاز آبی", description: "مواد محلول در آب..." },
  { title: "ایجاد امولسیون", description: "فاز آبی و فاز روغنی..." },
  { title: "افزودن رنگدانه", description: "پیگمنت‌های مشکی..." },
  { title: "تنظیم ویسکوزیته", description: "با افزودن صمغ‌ها..." },
  { title: "بسته‌بندی", description: "محصول نهایی..." },
];

const categories = [
  {
    icon: "💧",
    title: "فاز آبی",
    borderColor: "border-blue-100",
    bgColor: "bg-blue-100",
    textColor: "text-blue-600",
    dotColor: "bg-blue-400",
    items: [
      "آب مقطر: پایه اصلی",
      "گلیسیرین: حفظ رطوبت",
      "پلیمرهای فیلم‌ساز: لایه محافظ",
      "نگهدارنده: ایمنی محصول",
    ],
  },
  {
    icon: "🛢️",
    title: "فاز روغنی",
    borderColor: "border-amber-100",
    bgColor: "bg-amber-100",
    textColor: "text-amber-600",
    dotColor: "bg-amber-400",
    items: [
      "موم زنبور/کارنوبا: غلیظ‌کننده",
      "پارافین واکس: بافت کرمی و ضد آب",
      "روغن کرچک/جوجوبا: تغذیه و روان‌کنندگی",
    ],
  },
  {
    icon: "⚗️",
    title: "افزودنی‌ها",
    borderColor: "border-green-100",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    dotColor: "bg-green-400",
    items: [
      "پیگمنت مشکی: ایجاد رنگ",
      "صمغ زانتان/کاراگینان: تنظیم ویسکوزیته",
      "امولسیفایر: پایداری امولسیون",
    ],
  },
];

const highlights = [
  "انتخاب آب خالص و پایدار",
  "استفاده از موم‌های طبیعی برای ایجاد بافت ایده‌آل",
  "افزودن پلیمرهای فیلم‌ساز جهت ماندگاری بیشتر",
  "تنظیم ویسکوزیته با استفاده از صمغ‌های طبیعی",
  "دُز دقیق نگهدارنده‌ها و امولسیفایرها",
];
const Desc = ({desc})=>(
  <p className="text-gray-600 leading-relaxed text-lg text-center mb-12">
    {desc}
  </p>
)
const Section = ({ title, children, center }) => (
  <section className="py-12 px-6">
    <h2
      className={`text-3xl font-bold mb-6 text-gray-800 ${
        center ? "text-center" : ""
      }`}
    >
      {title}
    </h2>
    {children}
    <div className="divider my-12" /> {/* خط جداکننده زیبا */}
  </section>
);

function Formul() {
  const cols = ["ماده اولیه", "مقدار", "نقش در فرمول"];
  const rows = [
    ["آب مقطر", "۴۰–۵۰٪", "پایه فرمول، رطوبت‌رسان"],
    ["موم زنبور یا کارنوبا", "۱۰–۱۵٪", "غلیظ‌کننده، پایدارکننده"],
    ["پارافین واکس", "۵–۱۰٪", "بافت کرمی، ضد آب"],
  ];
  const desc = "برای ساخت یک ریمل باکیفیت، کافیست مواد اولیه را در نسبت‌های درست ترکیب کنید...";
  const myData = ```
  <scripts>
  const cols = ["ماده اولیه", "مقدار", "نقش در فرمول"];
  const rows = [
    ["آب مقطر", "۴۰–۵۰٪", "پایه فرمول، رطوبت‌رسان"],
    ["موم زنبور یا کارنوبا", "۱۰–۱۵٪", "غلیظ‌کننده، پایدارکننده"],
    ["پارافین واکس", "۵–۱۰٪", "بافت کرمی، ضد آب"],
  ];
  all varibales must defined here
  </scripts>\n

  مواد اولیه پایه \n
  <MyTable rows={rows} cols={cols} /> \n
  دسته‌بندی مواد اولیه \n center \n
  <MyCategories categories={categories} />\n
  🧫 مراحل تولید \n
  <MySteps steps={steps} />\n
  چطور می‌توان با این فرمول ریمل حرفه‌ای ساخت؟ \n center\n
  <Desc desc={desc}/>\n
  <Highlight title="نکات برجسته فرمول" highlights={highlights} />\n

  ```
  return (
    <div className="container mx-auto">
      <Section title="چطور می‌توان با این فرمول ریمل حرفه‌ای ساخت؟" center>
        <Desc desc={desc}/>
        <Highlight title="نکات برجسته فرمول" highlights={highlights} />
      </Section>

      <Section title="مواد اولیه پایه">
        <MyTable rows={rows} cols={cols} />
      </Section>

      

      <Section title="🧫 مراحل تولید" center>
        <MySteps steps={steps} />
      </Section>
<Section title="دسته‌بندی مواد اولیه" center>
        <MyCategories categories={categories} />
      </Section>
      
    </div>
  );
}

export default Formul;

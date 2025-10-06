import React, { useEffect, useMemo, useState } from "react";
import JSXParser from "react-jsx-parser";
import MyTable from "../components/Blog/MyTable";
import MyCategories from "../components/Blog/MyCategories";
import MySteps from "../components/Blog/MySteps";
import Highlight from "../components/Blog/Highlights";
import { Helmet } from "react-helmet-async";
import { useSelector } from "react-redux";

const Desc = ({ desc }) => (
  <p className="text-gray-600 leading-relaxed text-lg text-center mb-12">
    {desc}
  </p>
);

const ImageContainer = ({ title, imgUrl }) => (
  <div className="flex flex-col sm:space-y-2 space-y-5">
    <div className="px-1 flex justify-center sm:p-5 h-[250px] sm:h-[375px] lg:h-[475px] ">
      <img className="object-contain h-full" src={imgUrl} alt={title} />
    </div>
    <p className="text-center text-gray-600 text-sm sm:text-base">{title}</p>
  </div>
);

const Section = ({ title, children, center }) => (
  <section className="py-12 px-4 sm:px-6">
    <h2
      className={`text-3xl font-bold mb-6 text-gray-800 ${
        center ? "text-center" : ""
      }`}
    >
      {title}
    </h2>
    {children}
    <div className="divider my-12" />
  </section>
);

function cleanForSEO(text) {
  return text
    ?.toLowerCase()
    .replace(/[()،,؛;:"'!?[\]{}<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitScriptsAndBody(source) {
  if (!source) return { script: "", body: "" };
  const normalized = source.replace(/\\n/g, "\n");
  const match = normalized.match(/<scripts>([\s\S]*?)<\/scripts>/i);
  if (match) {
    const script = match[1].trim();
    const body = normalized.replace(match[0], "").trim();
    return { script, body };
  }
  return { script: "", body: normalized.trim() };
}

function buildBindings(scriptRaw) {
  if (!scriptRaw) return {};
  try {
    return eval(scriptRaw);
  } catch (e) {
    console.error("❌ خطا در اجرای اسکریپت DSL:", e);
    return {};
  }
}

function dslBodyToJSX(body) {
  const text = (body || "").replace(/\\n/g, "\n").trim();
  if (/<Section\b/i.test(text)) return text;

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const sections = [];
  let current = null;

  const flush = () => {
    if (!current) return;
    const centerAttr = current.center ? " center" : "";
    const safeTitle = (current.title || "").replace(/"/g, "&quot;");
    const inner = current.content.join("\n");
    sections.push(
      `<Section title="${safeTitle}"${centerAttr}>${inner}</Section>`
    );
    current = null;
  };

  for (const line of lines) {
    if (line.toLowerCase() === "center") {
      if (!current) {
        current = { title: "", center: true, content: [] };
      } else {
        current.center = true;
      }
      continue;
    }

    if (line.startsWith("<")) {
      if (!current) {
        current = { title: "", center: false, content: [] };
      }
      current.content.push(line);
      continue;
    }

    if (current) flush();
    current = { title: line, center: false, content: [] };
  }

  flush();
  return sections.join("\n");
}

function Formul() {
  const [source, setSource] = useState("");
  const [meta, setMeta] = useState(null); // 🔑 store SEO meta info
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const id = location.pathname.split("/")[3];

  const user = useSelector((state) => state.user.currentUser);
  const [customer, setCustomer] = useState(null);
  useEffect(() => {
      const fetchUser = async () => {
        try {
          const res = await userRequest.get("/users/me/" + user._id);
          setCustomer(res.data.customer);
        } catch (err) {
          setCustomer(false); // fallback
        }
      };
      fetchUser();
    }, [user]);


  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACK_URL}/api/formulation/find/` + id
        );
        if (!res.ok)
          throw new Error(
            "خطا در دریافت اطلاعات لطفا مجددا تلاش یا کنید یا به پشتیبانی اطلاع دهید"
          );
        const data = await res.json();

        if (mounted) {
          setSource(data.content || "");
          setMeta({
            title: data.title,
            desc: data.desc,
            keywords: data.keywords,
            author: data.author,
            thumbnail: data.thumbnail,
            id: data._id,
          });
        }
      } catch (e) {
        if (mounted) setErr(e?.message || "خطای ناشناخته");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, [id]);

  const { bindings, jsx } = useMemo(() => {
    try {
      const { script, body } = splitScriptsAndBody(source);
      const b = buildBindings(script);
      const jsxString = dslBodyToJSX(body);
      return { bindings: b, jsx: jsxString };
    } catch (e) {
      setErr(e?.message || "اشکال در پردازش DSL");
      return { bindings: {}, jsx: "" };
    }
  }, [source]);

  if (loading)
    return (
      <div className="text-center text-gray-500 py-12">در حال بارگذاری…</div>
    );
  if (err) return <div className="text-center text-red-500 py-12">خطا: {err}</div>;

  const ogImage = meta?.thumbnail || "/mainlogo.png";

  return (
    <div className="container mx-auto">
      {/* --- SEO Meta Tags --- */}
      {meta && (
        <Helmet>
          <title>{cleanForSEO(meta.title)} دورسین اسکین</title>
          <meta name="description" content={meta.desc} />
          <meta
            name="keywords"
            content={
              meta.keywords || "فرمول ساخت مواد اولیه , فرمول ساخت رایگان"
            }
          />
          <link rel="canonical" href={`/customers/formulation/${meta.id}`} />
          <meta property="og:type" content="article" />
          <meta property="og:title" content={meta.title} />
          <meta property="og:description" content={meta.desc} />
          <meta property="og:image" content={ogImage} />
          <meta
            property="og:url"
            content={`http://dorsinskin.ir/customers/formulation/${meta.id}`}
          />
          <meta name="author" content={meta.author || "دورسین اسکین"} />
        </Helmet>
      )}

      <JSXParser
        jsx={jsx}
        renderInWrapper={false}
        onError={(e) => setErr(String(e))}
        allowUnknownElements={false}
        components={{
          Section,
          Desc,
          MyTable,
          MyCategories,
          MySteps,
          Highlight,
          ImageContainer,
        }}
        bindings={bindings}
      />
    </div>
  );
}

export default Formul;

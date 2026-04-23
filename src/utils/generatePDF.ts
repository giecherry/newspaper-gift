import html2pdf from "html2pdf.js";
import type { Article } from "@/types";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export const generateArticlePDF = async (article: Article) => {
    const element = document.createElement("div");
    element.style.paddingBlock = "20px";
    element.style.paddingInline = "30px";
    element.style.fontFamily = "Georgia, 'Times New Roman', serif";
    element.style.lineHeight = "1.6";
    element.style.fontSize = "14px";
    element.style.color = "#333";
    element.style.maxWidth = "900px";
    element.style.margin = "0 auto";

    const header = document.createElement("div");
    header.style.textAlign = "center";
    header.style.padding = "10px";
    header.style.borderTop = "1px solid #ddd";
    header.style.borderBottom = "1px solid #ddd";

    const logoContainer = document.createElement("div");
    logoContainer.style.display = "flex";
    logoContainer.style.alignItems = "center";
    logoContainer.style.justifyContent = "center";
    logoContainer.style.gap = "12px";
    logoContainer.style.marginBottom = "0";
    logoContainer.style.paddingBlock = "10px";
    logoContainer.style.lineHeight = "1";


    const logoText1 = document.createElement("span");
    logoText1.textContent = "LA";
    logoText1.style.fontFamily = "Georgia, 'Times New Roman', serif";
    logoText1.style.fontWeight = "700";
    logoText1.style.fontSize = "36px";
    logoText1.style.letterSpacing = "-0.01em";
    logoText1.style.color = "#000";
    logoText1.style.position = "relative";
    logoText1.style.top = "-14px";
    logoContainer.appendChild(logoText1);

    const logoImg = document.createElement("img");
    logoImg.src = "/logo/favicon.svg";
    logoImg.style.width = "36px";
    logoImg.style.height = "36px";
    logoImg.style.display = "flex";
    logoImg.style.verticalAlign = "middle";
    logoImg.style.flexShrink = "0";
    logoContainer.appendChild(logoImg);

    const logoText2 = document.createElement("span");
    logoText2.textContent = "MUCHI";
    logoText2.style.fontFamily = "Georgia, 'Times New Roman', serif";
    logoText2.style.fontWeight = "700";
    logoText2.style.fontSize = "36px";
    logoText2.style.letterSpacing = "-0.01em";
    logoText2.style.color = "#000";
    logoText2.style.position = "relative";
    logoText2.style.top = "-14px";
    logoContainer.appendChild(logoText2);

    header.appendChild(logoContainer);
    element.appendChild(header);

    if (article.kicker) {
        const kicker = document.createElement("p");
        kicker.textContent = article.kicker.toUpperCase();
        kicker.style.fontSize = "12px";
        kicker.style.fontWeight = "700";
        kicker.style.color = "#666";
        kicker.style.letterSpacing = "0.05em";
        kicker.style.marginBottom = "12px";
        element.appendChild(kicker);
    }

    const title = document.createElement("h1");
    title.textContent = article.title;
    title.style.fontSize = "32px";
    title.style.marginBottom = "16px";
    title.style.fontWeight = "700";
    title.style.lineHeight = "1.2";
    title.style.color = "#111";
    element.appendChild(title);

    if (article.subtitle) {
        const subtitle = document.createElement("p");
        subtitle.textContent = article.subtitle;
        subtitle.style.fontSize = "18px";
        subtitle.style.color = "#444";
        subtitle.style.marginBottom = "24px";
        subtitle.style.lineHeight = "1.5";
        element.appendChild(subtitle);
    }

    const meta = document.createElement("div");
    meta.style.borderTop = "1px solid #ddd";
    meta.style.borderBottom = "1px solid #ddd";
    meta.style.paddingTop = "12px";
    meta.style.paddingBottom = "12px";
    meta.style.marginBottom = "24px";
    meta.style.fontSize = "13px";
    meta.style.color = "#666";

    const bylineParts: string[] = [];
    bylineParts.push(`Por ${article.author}`);
    if (article.location) bylineParts.push(`${article.location}`);
    bylineParts.push(format(new Date(article.publishedAt), "d 'de' MMMM 'de' yyyy", { locale: es }));

    meta.textContent = bylineParts.join(" • ");
    element.appendChild(meta);

    if (article.imageUrl) {
        const imgContainer = document.createElement("div");
        imgContainer.style.marginBottom = "24px";
        imgContainer.style.width = "100%";
        imgContainer.style.aspectRatio = "16/10";
        imgContainer.style.backgroundImage = `url(${article.imageUrl})`;
        imgContainer.style.backgroundSize = "cover";
        imgContainer.style.backgroundPosition = "center";
        imgContainer.style.backgroundRepeat = "no-repeat";
        imgContainer.style.borderRadius = "4px";


        element.appendChild(imgContainer);

        if (article.imageCaption) {
            const caption = document.createElement("p");
            caption.textContent = article.imageCaption;
            caption.style.fontSize = "12px";
            caption.style.color = "#999";
            caption.style.fontStyle = "italic";
            caption.style.marginTop = "8px";
            caption.style.marginBottom = "24px";
            element.appendChild(caption);
        }
    }

    const body = document.createElement("div");
    body.innerHTML = article.body;
    body.querySelectorAll("p").forEach((p) => {
        p.style.marginBottom = "16px";
        p.style.lineHeight = "1.8";
        p.style.textAlign = "justify";
    });
    element.appendChild(body);

    const options = {
        margin: [10, 10, 10, 10] as const,
        filename: `newspaper.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
        outputType: "blob",
    } as any;

    const pdfBlob = await html2pdf().set(options).from(element).output("blob");

    if (navigator.share) {
        try {
            const file = new File([pdfBlob], `newspaper.pdf`, { type: "application/pdf" });
            await navigator.share({
                files: [file],
                title: "Newspaper",
            });
        } catch (error) {
            if (error instanceof Error && error.name !== "AbortError") {
                console.error("Share failed:", error);
            }
        }
    } else {
        fallbackDownload(pdfBlob, `newspaper.pdf`);
    }
};

const fallbackDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

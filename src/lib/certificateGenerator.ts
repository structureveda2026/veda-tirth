"use client";

/**
 * Devotee Gotra & Sankalp Certificate Generator
 * Client-side HTML5 Canvas renderer producing authentic high-res Gold-Foil Blessing Certificates
 */

export interface SankalpCertificateData {
  devoteeName: string;
  gotra: string;
  occasion: string;
  familyMembers?: string;
  templeName: string;
  sankalpDate: string;
  sankalpId: string;
}

export function generateSankalpCertificateBlob(
  data: SankalpCertificateData
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 800;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject(new Error("Unable to create canvas context"));
        return;
      }

      // 1. Sandalwood / Ivory Parchment Background
      const bgGrad = ctx.createLinearGradient(0, 0, 1200, 800);
      bgGrad.addColorStop(0, "#FFFDF9");
      bgGrad.addColorStop(0.5, "#F7F1E5");
      bgGrad.addColorStop(1, "#FAF4E6");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1200, 800);

      // Subtle parchment vintage vignette
      const vignette = ctx.createRadialGradient(600, 400, 200, 600, 400, 700);
      vignette.addColorStop(0, "rgba(255, 255, 255, 0)");
      vignette.addColorStop(1, "rgba(184, 134, 11, 0.12)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, 1200, 800);

      // 2. Double Royal Gold Border
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 6;
      ctx.strokeRect(30, 30, 1140, 740);

      ctx.strokeStyle = "#7A1B1B";
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 42, 1116, 716);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.6)";
      ctx.lineWidth = 1;
      ctx.strokeRect(48, 48, 1104, 704);

      // Corner Ornamental Motifs
      const drawCorner = (x: number, y: number) => {
        ctx.fillStyle = "#D4AF37";
        ctx.font = "bold 24px serif";
        ctx.textAlign = "center";
        ctx.fillText("ॐ", x, y);
      };
      drawCorner(70, 75);
      drawCorner(1130, 75);
      drawCorner(70, 735);
      drawCorner(1130, 735);

      // 3. Top Auspicious Shloka
      ctx.textAlign = "center";
      ctx.fillStyle = "#7A1B1B";
      ctx.font = "bold 22px 'Noto Serif Devanagari', serif";
      ctx.fillText("॥ श्री गणेशाय नमः • ॐ नमः शिवाय • जय श्री राम ॥", 600, 95);

      // 4. Main Certificate Header
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 34px 'Marcellus', 'Cinzel', serif";
      ctx.fillText("VEDA STRUCTURE • पावन संकल्प आशीर्वाद पत्र", 600, 145);

      ctx.fillStyle = "#6E1515";
      ctx.font = "italic 16px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Sacred Consecration & Deity Blessings at the Sanctum Sanctorum", 600, 175);

      // Gold Divider Line
      const divGrad = ctx.createLinearGradient(200, 0, 1000, 0);
      divGrad.addColorStop(0, "rgba(212, 175, 55, 0)");
      divGrad.addColorStop(0.5, "rgba(212, 175, 55, 0.9)");
      divGrad.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = divGrad;
      ctx.fillRect(250, 195, 700, 2);

      // 5. Temple Name Box
      ctx.fillStyle = "#4A0E0E";
      ctx.font = "bold 24px 'Marcellus', serif";
      ctx.fillText(`॥ ${data.templeName.toUpperCase()} ॥`, 600, 240);

      // Certificate Body Text
      ctx.fillStyle = "#261612";
      ctx.font = "18px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(
        "This sacred certificate reverently attests that the divine Sankalp and Prasad offering",
        600,
        280
      );
      ctx.fillText(
        "has been consecrated in the pious name and gotra of the devotee family:",
        600,
        308
      );

      // 6. Devotee Name & Gotra Highlight Box
      ctx.fillStyle = "rgba(255, 248, 225, 0.9)";
      ctx.fillRect(200, 340, 800, 130);
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(200, 340, 800, 130);

      // Devotee Name
      ctx.fillStyle = "#7A1B1B";
      ctx.font = "bold 32px 'Marcellus', serif";
      ctx.fillText(data.devoteeName || "Shraddhalu Devotee", 600, 390);

      // Gotra & Occasion
      ctx.fillStyle = "#261612";
      ctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
      const gotraText = `गोत्र (Gotra): ${data.gotra || "Kashyap"}   •   संकल्प हेतु: ${data.occasion || "Samastha Parivar Shanti & Kalyan"}`;
      ctx.fillText(gotraText, 600, 435);

      // 7. Family Members List (if present)
      if (data.familyMembers && data.familyMembers.trim()) {
        ctx.fillStyle = "#59443D";
        ctx.font = "italic 15px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(`Devotee Family Members: ${data.familyMembers}`, 600, 500);
      }

      // 8. Vedic Blessing Sanskrit Shloka
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 20px 'Noto Serif Devanagari', serif";
      ctx.fillText(
        "॥ ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥",
        600,
        545
      );

      ctx.fillStyle = "#59443D";
      ctx.font = "14px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(
        "May Lord's eternal grace bestow auspicious health, prosperity, peace, and spiritual protection upon your household.",
        600,
        575
      );

      // Bottom Metadata Row
      ctx.fillStyle = "rgba(212, 175, 55, 0.4)";
      ctx.fillRect(100, 620, 1000, 1);

      // Date & Sankalp ID
      ctx.textAlign = "left";
      ctx.fillStyle = "#261612";
      ctx.font = "bold 14px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(`Auspicious Date: ${data.sankalpDate}`, 120, 660);
      ctx.fillText(`Sankalp Seva ID: ${data.sankalpId}`, 120, 685);
      ctx.fillStyle = "#166534";
      ctx.fillText("✓ 100% Mandir Verified & Consecrated", 120, 710);

      // Authorized Temple Seal Simulation on the Right
      ctx.textAlign = "center";
      const sealX = 1020;
      const sealY = 675;

      ctx.save();
      ctx.beginPath();
      ctx.arc(sealX, sealY, 45, 0, Math.PI * 2);
      ctx.strokeStyle = "#8B0000";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sealX, sealY, 40, 0, Math.PI * 2);
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#8B0000";
      ctx.font = "bold 10px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("VEDA STRUCTURE", sealX, sealY - 18);
      ctx.font = "bold 14px serif";
      ctx.fillText("ॐ", sealX, sealY);
      ctx.font = "bold 9px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("PAVITRA SEVA", sealX, sealY + 16);
      ctx.fillText("SEAL", sealX, sealY + 28);
      ctx.restore();

      // Return Data URL
      const dataUrl = canvas.toDataURL("image/png");
      resolve(dataUrl);
    } catch (err) {
      reject(err);
    }
  });
}

export function downloadSankalpCertificate(
  data: SankalpCertificateData
): Promise<void> {
  return generateSankalpCertificateBlob(data).then((dataUrl) => {
    const link = document.createElement("a");
    link.download = `VedaStructure-Sankalp-Patra-${data.sankalpId || "Aashirwad"}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

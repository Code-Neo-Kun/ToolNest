"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

interface ToolRendererProps {
  componentPath: string | undefined;
}

type ToolComponent = ComponentType<Record<string, never>>;

const loadingFallback = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-slate-600 dark:text-slate-400">
    Loading tool workspace…
  </div>
);

const DYNAMIC_TOOLS: Record<string, ToolComponent> = {
  "@/components/tools/image/ImageCompressorTool": dynamic(
    () => import("@/components/tools/image/ImageCompressorTool").then((m) => m.ImageCompressorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/BackgroundRemoverTool": dynamic(
    () => import("@/components/tools/image/BackgroundRemoverTool").then((m) => m.BackgroundRemoverTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/BatchImageCompressorTool": dynamic(
    () => import("@/components/tools/image/BatchImageCompressorTool").then((m) => m.BatchImageCompressorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/ImageResizerTool": dynamic(
    () => import("@/components/tools/image/ImageResizerTool").then((m) => m.ImageResizerTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/PngToJpgTool": dynamic(
    () => import("@/components/tools/image/PngToJpgTool").then((m) => m.PngToJpgTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/JpgToPngTool": dynamic(
    () => import("@/components/tools/image/JpgToPngTool").then((m) => m.JpgToPngTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/ImageToBase64Tool": dynamic(
    () => import("@/components/tools/image/ImageToBase64Tool").then((m) => m.ImageToBase64Tool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/FaviconGeneratorTool": dynamic(
    () => import("@/components/tools/image/FaviconGeneratorTool").then((m) => m.FaviconGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/ExifViewerRemoverTool": dynamic(
    () => import("@/components/tools/image/ExifViewerRemoverTool").then((m) => m.ExifViewerRemoverTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/ImageCropperTool": dynamic(
    () => import("@/components/tools/image/ImageCropperTool").then((m) => m.ImageCropperTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/WebpConverterTool": dynamic(
    () => import("@/components/tools/image/WebpConverterTool").then((m) => m.WebpConverterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/ColorPaletteExtractorTool": dynamic(
    () => import("@/components/tools/image/ColorPaletteExtractorTool").then((m) => m.ColorPaletteExtractorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/image/ImageWatermarkTool": dynamic(
    () => import("@/components/tools/image/ImageWatermarkTool").then((m) => m.ImageWatermarkTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/WordCounterTool": dynamic(
    () => import("@/components/tools/text/WordCounterTool").then((m) => m.WordCounterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/CaseConverterTool": dynamic(
    () => import("@/components/tools/text/CaseConverterTool").then((m) => m.CaseConverterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/LoremIpsumTool": dynamic(
    () => import("@/components/tools/text/LoremIpsumTool").then((m) => m.LoremIpsumTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/SlugGeneratorTool": dynamic(
    () => import("@/components/tools/text/SlugGeneratorTool").then((m) => m.SlugGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/TextDiffCheckerTool": dynamic(
    () => import("@/components/tools/text/TextDiffCheckerTool").then((m) => m.TextDiffCheckerTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/MarkdownHtmlConverterTool": dynamic(
    () => import("@/components/tools/text/MarkdownHtmlConverterTool").then((m) => m.MarkdownHtmlConverterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/TextToSpeechTool": dynamic(
    () => import("@/components/tools/text/TextToSpeechTool").then((m) => m.TextToSpeechTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/FindReplaceTool": dynamic(
    () => import("@/components/tools/text/FindReplaceTool").then((m) => m.FindReplaceTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/text/SocialMediaCounterTool": dynamic(
    () => import("@/components/tools/text/SocialMediaCounterTool").then((m) => m.SocialMediaCounterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/productivity/MarkdownEditorTool": dynamic(
    () => import("@/components/tools/productivity/MarkdownEditorTool").then((m) => m.MarkdownEditorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/JsonFormatterTool": dynamic(
    () => import("@/components/tools/developer/JsonFormatterTool").then((m) => m.JsonFormatterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/Base64EncoderTool": dynamic(
    () => import("@/components/tools/developer/Base64EncoderTool").then((m) => m.Base64EncoderTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/UrlEncoderTool": dynamic(
    () => import("@/components/tools/developer/UrlEncoderTool").then((m) => m.UrlEncoderTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/UuidGeneratorTool": dynamic(
    () => import("@/components/tools/developer/UuidGeneratorTool").then((m) => m.UuidGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/HashGeneratorTool": dynamic(
    () => import("@/components/tools/developer/HashGeneratorTool").then((m) => m.HashGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/CronExpressionParserTool": dynamic(
    () => import("@/components/tools/developer/CronExpressionParserTool").then((m) => m.CronExpressionParserTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/GitignoreGeneratorTool": dynamic(
    () => import("@/components/tools/developer/GitignoreGeneratorTool").then((m) => m.GitignoreGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/CsvJsonConverterTool": dynamic(
    () => import("@/components/tools/developer/CsvJsonConverterTool").then((m) => m.CsvJsonConverterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/UserAgentParserTool": dynamic(
    () => import("@/components/tools/developer/UserAgentParserTool").then((m) => m.UserAgentParserTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/HttpStatusReferenceTool": dynamic(
    () => import("@/components/tools/developer/HttpStatusReferenceTool").then((m) => m.HttpStatusReferenceTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/SemverComparatorTool": dynamic(
    () => import("@/components/tools/developer/SemverComparatorTool").then((m) => m.SemverComparatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/JwtDecoderTool": dynamic(
    () => import("@/components/tools/developer/JwtDecoderTool").then((m) => m.JwtDecoderTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/RegexTesterTool": dynamic(
    () => import("@/components/tools/developer/RegexTesterTool").then((m) => m.RegexTesterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/developer/TimestampConverterTool": dynamic(
    () => import("@/components/tools/developer/TimestampConverterTool").then((m) => m.TimestampConverterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/MetaTagGeneratorTool": dynamic(
    () => import("@/components/tools/seo/MetaTagGeneratorTool").then((m) => m.MetaTagGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/RobotsGeneratorTool": dynamic(
    () => import("@/components/tools/seo/RobotsGeneratorTool").then((m) => m.RobotsGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/SerpSnippetPreviewTool": dynamic(
    () => import("@/components/tools/seo/SerpSnippetPreviewTool").then((m) => m.SerpSnippetPreviewTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/MetaPixelWidthCheckerTool": dynamic(
    () => import("@/components/tools/seo/MetaPixelWidthCheckerTool").then((m) => m.MetaPixelWidthCheckerTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/HreflangGeneratorTool": dynamic(
    () => import("@/components/tools/seo/HreflangGeneratorTool").then((m) => m.HreflangGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/KeywordDensityCheckerTool": dynamic(
    () => import("@/components/tools/seo/KeywordDensityCheckerTool").then((m) => m.KeywordDensityCheckerTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/SitemapGeneratorTool": dynamic(
    () => import("@/components/tools/seo/SitemapGeneratorTool").then((m) => m.SitemapGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/seo/OgPreviewTool": dynamic(
    () => import("@/components/tools/seo/OgPreviewTool").then((m) => m.OgPreviewTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/PasswordGeneratorTool": dynamic(
    () => import("@/components/tools/utility/PasswordGeneratorTool").then((m) => m.PasswordGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/QrGeneratorTool": dynamic(
    () => import("@/components/tools/utility/QrGeneratorTool").then((m) => m.QrGeneratorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/ColorPickerTool": dynamic(
    () => import("@/components/tools/utility/ColorPickerTool").then((m) => m.ColorPickerTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/PercentageCalculatorTool": dynamic(
    () => import("@/components/tools/utility/PercentageCalculatorTool").then((m) => m.PercentageCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/UnitConverterTool": dynamic(
    () => import("@/components/tools/utility/UnitConverterTool").then((m) => m.UnitConverterTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/AgeDateDifferenceTool": dynamic(
    () => import("@/components/tools/utility/AgeDateDifferenceTool").then((m) => m.AgeDateDifferenceTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/BmiCalculatorTool": dynamic(
    () => import("@/components/tools/utility/BmiCalculatorTool").then((m) => m.BmiCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/WorldClockTool": dynamic(
    () => import("@/components/tools/utility/WorldClockTool").then((m) => m.WorldClockTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/utility/RandomGeneratorsTool": dynamic(
    () => import("@/components/tools/utility/RandomGeneratorsTool").then((m) => m.RandomGeneratorsTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/EmiCalculatorTool": dynamic(
    () => import("@/components/tools/finance/EmiCalculatorTool").then((m) => m.EmiCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/GstCalculatorTool": dynamic(
    () => import("@/components/tools/finance/GstCalculatorTool").then((m) => m.GstCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/RoiCalculatorTool": dynamic(
    () => import("@/components/tools/finance/RoiCalculatorTool").then((m) => m.RoiCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/CompoundInterestCalculatorTool": dynamic(
    () => import("@/components/tools/finance/CompoundInterestCalculatorTool").then((m) => m.CompoundInterestCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/IncomeTaxCalculatorTool": dynamic(
    () => import("@/components/tools/finance/IncomeTaxCalculatorTool").then((m) => m.IncomeTaxCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/SipCalculatorTool": dynamic(
    () => import("@/components/tools/finance/SipCalculatorTool").then((m) => m.SipCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/finance/SalaryCalculatorTool": dynamic(
    () => import("@/components/tools/finance/SalaryCalculatorTool").then((m) => m.SalaryCalculatorTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfMergeTool": dynamic(
    () => import("@/components/tools/pdf/PdfMergeTool").then((m) => m.PdfMergeTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfSplitTool": dynamic(
    () => import("@/components/tools/pdf/PdfSplitTool").then((m) => m.PdfSplitTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfRemovePagesTool": dynamic(
    () => import("@/components/tools/pdf/PdfRemovePagesTool").then((m) => m.PdfRemovePagesTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfExtractPagesTool": dynamic(
    () => import("@/components/tools/pdf/PdfExtractPagesTool").then((m) => m.PdfExtractPagesTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfRotateTool": dynamic(
    () => import("@/components/tools/pdf/PdfRotateTool").then((m) => m.PdfRotateTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfPageNumbersTool": dynamic(
    () => import("@/components/tools/pdf/PdfPageNumbersTool").then((m) => m.PdfPageNumbersTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfWatermarkTool": dynamic(
    () => import("@/components/tools/pdf/PdfWatermarkTool").then((m) => m.PdfWatermarkTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfCropTool": dynamic(
    () => import("@/components/tools/pdf/PdfCropTool").then((m) => m.PdfCropTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/JpgToPdfTool": dynamic(
    () => import("@/components/tools/pdf/JpgToPdfTool").then((m) => m.JpgToPdfTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfOrganizeTool": dynamic(
    () => import("@/components/tools/pdf/PdfOrganizeTool").then((m) => m.PdfOrganizeTool),
    { loading: loadingFallback },
  ),
  "@/components/tools/pdf/PdfCompressorTool": dynamic(
    () => import("@/components/tools/pdf/PdfCompressorTool").then((m) => m.PdfCompressorTool),
    { loading: loadingFallback },
  ),
};

export default function ToolRenderer({ componentPath }: ToolRendererProps) {
  if (!componentPath) {
    return null;
  }

  const ToolComponent = DYNAMIC_TOOLS[componentPath];
  if (!ToolComponent) {
    return <div className="p-6">Tool component not registered.</div>;
  }

  return <ToolComponent />;
}

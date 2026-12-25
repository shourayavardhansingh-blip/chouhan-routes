"use client";

import React from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { Button } from "@/components/ui/Button";
import { FileText } from "lucide-react";

interface PdfDownloadButtonProps {
  slug: string;
}

export function PdfDownloadButton({ slug }: PdfDownloadButtonProps) {
  const { currency } = useCurrency();

  return (
    <a
      href={`/api/tours/${slug}/pdf?currency=${currency}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button
        variant="outline"
        size="lg"
        className="border-marble/40 text-marble hover:bg-white/10"
      >
        <FileText className="w-4 h-4 mr-2" />
        Download PDF Lookbook
      </Button>
    </a>
  );
}

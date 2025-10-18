
import React, { useEffect, useRef } from 'react';

declare const JsBarcode: any;

interface BarcodeProps {
  value: string;
}

const Barcode: React.FC<BarcodeProps> = ({ value }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (svgRef.current) {
      try {
        JsBarcode(svgRef.current, value, {
          format: "CODE128",
          displayValue: false,
          margin: 0,
          width: 2,
          height: 50,
        });
      } catch (e) {
        console.error("Barcode generation failed", e);
      }
    }
  }, [value]);

  return <svg ref={svgRef}></svg>;
};

export default Barcode;

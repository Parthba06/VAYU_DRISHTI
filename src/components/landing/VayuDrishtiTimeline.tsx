import React from "react";
import { Timeline } from "@/components/ui/timeline";

const imgShadow =
  "rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]";

export function VayuDrishtiTimeline() {
  const data = [
    {
      title: "Step 1",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Real-Time IoT Ingestion
          </h4>
          <p className="text-neutral-700 dark:text-neutral-300 text-xs md:text-sm font-normal mb-8">
            Factory, transport and energy sensors stream live CO₂ data via
            paho-mqtt with JWT authentication. Data is ingested across all 3
            sectors in real time through Apache Kafka pipelines.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="IoT sensors in factory"
              className={imgShadow}
            />
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Industrial monitoring"
              className={imgShadow}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Step 2",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            NASA Satellite Cross-Verification
          </h4>
          <p className="text-neutral-700 dark:text-neutral-300 text-xs md:text-sm font-normal mb-8">
            NASA GEOS-CF and Google Earth Engine triangulate every self-reported
            emission value. Discrepancies above 20% are automatically flagged
            for regulator review.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Earth from space"
              className={imgShadow}
            />
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Satellite data visualization"
              className={imgShadow}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Step 3",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            AI Anomaly Detection & Forecasting
          </h4>
          <p className="text-neutral-700 dark:text-neutral-300 text-xs md:text-sm font-normal mb-4">
            PyTorch + XGBoost models flag emission spikes in under 1 second.
            Facebook Prophet predicts sector-level emissions 30, 60 &amp; 90
            days ahead with 87% accuracy.
          </p>
          <div className="mb-8">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ Real-time spike detection via PyTorch
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ XGBoost mismatch classification
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ 87% forecast accuracy with Prophet
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ Seasonal decomposition analysis
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="AI analysis"
              className={imgShadow}
            />
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Data dashboard"
              className={imgShadow}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Step 4",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Blockchain Audit Trail & Public Scoring
          </h4>
          <p className="text-neutral-700 dark:text-neutral-300 text-xs md:text-sm font-normal mb-4">
            Every verified record is SHA-256 hashed and permanently written to
            Polygon via Solidity smart contracts. Companies receive daily 0–100
            compliance scores (A/B/C/D/F) visible to the public.
          </p>
          <div className="mb-8">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ SHA-256 hashed emission records
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ Polygon smart contract storage
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ IPFS archival via Pinata
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              ✅ Public compliance scoreboard
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1639762681057-408e52192e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Blockchain"
              className={imgShadow}
            />
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Compliance dashboard"
              className={imgShadow}
            />
          </div>
        </div>
      ),
    },
  ];

  return <Timeline data={data} />;
}

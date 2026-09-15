"use client";

import { Label } from "@/components/ui/label";
import { DatePicker } from "@/components/ui/date-picker";
import { dateToYmdString, ymdStringToDate } from "../lib/remarkDates";

type PricingRemarkDateFieldsProps = {
  startField: string;
  endField: string;
  startValue: string;
  endValue: string;
  startError?: string;
  endError?: string;
  startTouched?: boolean;
  endTouched?: boolean;
  setFieldValue: (field: string, value: unknown) => void;
  setFieldTouched: (field: string, touched?: boolean) => void;
};

export function PricingRemarkDateFields({
  startField,
  endField,
  startValue,
  endValue,
  startError,
  endError,
  startTouched,
  endTouched,
  setFieldValue,
  setFieldTouched,
}: PricingRemarkDateFieldsProps) {
  return (
    <div className="rounded-lg border border-brand/10 bg-brand/5 px-4 py-4 space-y-4">
      <p className="text-sm text-gray-700">
        Holiday and event tariffs apply only within the window you set below.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Start date</Label>
          <DatePicker
            date={ymdStringToDate(startValue)}
            onDateChange={(d) => {
              setFieldValue(startField, dateToYmdString(d));
              setFieldTouched(startField, true);
            }}
            placeholder="Select start date"
          />
          {startError && startTouched && (
            <p className="text-red-500 text-sm">{startError}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">End date</Label>
          <DatePicker
            date={ymdStringToDate(endValue)}
            onDateChange={(d) => {
              setFieldValue(endField, dateToYmdString(d));
              setFieldTouched(endField, true);
            }}
            placeholder="Select end date"
          />
          {endError && endTouched && (
            <p className="text-red-500 text-sm">{endError}</p>
          )}
        </div>
      </div>
    </div>
  );
}

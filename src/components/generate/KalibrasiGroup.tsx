/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import SelectField from "../form/input/react-hook/SelectFieldHook";
import Input from "../form/input/react-hook/InputFieldHook";

const larutanPh = [
  { value: "aquadest", label: "Aquadest" },
  { value: "4", label: "Buffer 4" },
  { value: "6.86", label: "Buffer 6.86" },
  { value: "7", label: "Buffer 7" },
  { value: "9.18", label: "Buffer 9.18" },
  { value: "10", label: "Buffer 10" },
];
const larutanCod = [
  { value: "aquadest", label: "Aquadest" },
  { value: "25", label: "25 mg/L" },
  { value: "50", label: "50 mg/L" },
  { value: "75", label: "75 mg/L" },
  { value: "100", label: "100 mg/L" },
  { value: "200", label: "200 mg/L" },
];
const larutanTss = [
  { value: "aquadest", label: "Aquadest" },
  { value: "20", label: "20 mg/L" },
  { value: "30", label: "30 mg/L" },
  { value: "40", label: "40 mg/L" },
  { value: "50", label: "50 mg/L" },
];
const larutanNh3n = [
  { value: "aquadest", label: "Aquadest" },
  { value: "1", label: "1 mg/L" },
  { value: "2", label: "2 mg/L" },
  { value: "3", label: "3 mg/L" },
];

export default function KalibrasiGroup({
  name,
  title,
}: {
  name: "cod" | "ph" | "tss" | "nh3n";
  title: string;
}) {
  const { register, control } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `kalibrasi.${name}`,
  });

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-700 dark:text-gray-400">
        {title}
      </h3>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-[1fr_120px_1fr_auto] gap-4"
        >
          {/* Larutan */}
          <SelectField
            {...register(`kalibrasi.${name}.${index}.larutan`, {
              required: true,
            })}
            className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
            required
          >
            <option
              value=""
              className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
            >
              Pilih larutan
            </option>
            {name === "cod" &&
              larutanCod.map((larutan) => (
                <option
                  key={larutan.value}
                  value={larutan.value}
                  className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                >
                  {larutan.label}
                </option>
              ))}
            {name === "ph" &&
              larutanPh.map((larutan) => (
                <option
                  key={larutan.value}
                  value={larutan.value}
                  className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                >
                  {larutan.label}
                </option>
              ))}
            {name === "tss" &&
              larutanTss.map((larutan) => (
                <option
                  key={larutan.value}
                  value={larutan.value}
                  className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                >
                  {larutan.label}
                </option>
              ))}
            {name === "nh3n" &&
              larutanNh3n.map((larutan) => (
                <option
                  key={larutan.value}
                  value={larutan.value}
                  className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                >
                  {larutan.label}
                </option>
              ))}
          </SelectField>

          {/* Nilai */}
          <Input
            type="number"
            step="any"
            {...register(`kalibrasi.${name}.${index}.nilai`, {
              // required: true,
              setValueAs: (v) => (v === "" ? undefined : Number(v)),
            })}
            placeholder="Nilai"
          />

          {/* Keterangan */}
          <Input
            {...register(`kalibrasi.${name}.${index}.keterangan`)}
            placeholder="Keterangan"
          />

          {/* Remove */}
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-5"
            >
              <path
                fillRule="evenodd"
                d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      ))}

      {/* Add button */}
      <button
        type="button"
        onClick={() => append({ larutan: "", nilai: "", keterangan: "" })}
        className="text-blue-500"
      >
        + tambah input
      </button>
    </div>
  );
}

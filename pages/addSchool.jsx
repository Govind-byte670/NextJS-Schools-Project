import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState } from "react";
import Link from "next/link";

// ✅ Validation schema
const schema = yup.object({
  name: yup.string().required("Name is required"),
  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  contact: yup
    .string()
    .matches(/^\d{7,15}$/, "Contact must be 7-15 digits")
    .required("Contact is required"),
  email_id: yup.string().email("Invalid email").required("Email is required"),
  image: yup
    .mixed()
    .test(
      "required",
      "Image is required",
      (value) => value && value.length > 0
    ),
});

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const [serverMsg, setServerMsg] = useState(null);

  // ✅ Submit handler
  const onSubmit = async (data) => {
    setServerMsg(null);

    try {
      // Step 1: Upload image to Cloudinary
      const imgData = new FormData();
      imgData.append("file", data.image[0]);
      imgData.append(
        "upload_preset",
        process.env.NEXT_PUBLIC_CLOUDINARY_PRESET
      );

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD}/image/upload`,
        { method: "POST", body: imgData }
      );

      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok)
        throw new Error(uploadJson.error?.message || "Upload failed");

      const imageUrl = uploadJson.secure_url;

      // Step 2: Send JSON with image URL to API
      const res = await fetch("/api/schools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, image: imageUrl }),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerMsg({
          type: "error",
          text: json?.error || `Failed to save school (status ${res.status})`,
        });
        return;
      }

      setServerMsg({ type: "success", text: "School saved successfully!" });
      reset();
    } catch (err) {
      console.error("Submit Error:", err);
      setServerMsg({
        type: "error",
        text: "Network error. Please check your connection or server logs.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Add School</h1>
          <Link href="/showSchools" className="text-blue-600 hover:underline">
            View Schools
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl shadow p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="School Name" error={errors.name?.message}>
              <input
                {...register("name")}
                className="input"
                placeholder="Greenfield Public School"
              />
            </Field>

            <Field label="Email" error={errors.email_id?.message}>
              <input
                {...register("email_id")}
                type="email"
                className="input"
                placeholder="contact@school.com"
              />
            </Field>

            <Field label="Contact" error={errors.contact?.message}>
              <input
                {...register("contact")}
                className="input"
                inputMode="numeric"
                placeholder="9876543210"
              />
            </Field>

            <Field label="State" error={errors.state?.message}>
              <input
                {...register("state")}
                className="input"
                placeholder="Haryana"
              />
            </Field>
          </div>

          <Field label="Address" error={errors.address?.message}>
            <input
              {...register("address")}
              className="input"
              placeholder="123, MG Road"
            />
          </Field>

          <Field label="City" error={errors.city?.message}>
            <input
              {...register("city")}
              className="input"
              placeholder="Gurugram"
            />
          </Field>

          <Field label="Image" error={errors.image?.message}>
            <input
              {...register("image")}
              type="file"
              accept=".png,.jpg,.jpeg,.webp"
              className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-gray-200"
            />
          </Field>

          {serverMsg && (
            <p
              className={
                serverMsg.type === "error" ? "text-red-600" : "text-green-600"
              }
            >
              {serverMsg.text}
            </p>
          )}

          <button disabled={isSubmitting} type="submit" className="btn-primary">
            {isSubmitting ? "Saving..." : "Save School"}
          </button>
        </form>
      </main>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

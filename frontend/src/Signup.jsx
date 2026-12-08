import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // Backend uses multer upload.fields([{ name: "avatar" }, { name: "coverImage" }])
      // Therefore, we must send multipart/form-data using FormData
      const formData = new FormData();
      formData.append("fullname", data.fullname);
      formData.append("username", data.username);
      formData.append("email", data.email);
      formData.append("password", data.password);

      if (data.avatar && data.avatar[0]) {
        formData.append("avatar", data.avatar[0]);
      }

      if (data.coverImage && data.coverImage[0]) {
        formData.append("coverImage", data.coverImage[0]);
      }

      const response = await fetch(
        "http://localhost:8000/api/v1/auth/register",
        {
          method: "POST",
          // Note: Do not set Content-Type header manually; the browser automatically sets multipart/form-data with the boundary
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.log("Backend error:", result);
        alert(result.message || "Failed to register");
        return;
      }

      console.log("Success:", result);
      alert("Registration successful! Please check your email for verification.");
    } catch (error) {
      console.log("Network error:", error);
      alert("Something went wrong. Please check your connection.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 pt-24 pb-12">
      <div className="w-full max-w-md bg-neutral-900/60 border border-neutral-800 rounded-2xl p-8 backdrop-blur-sm">
        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-white">Create an account</h2>
          <p className="text-sm text-neutral-400 mt-1">Join TubeNext to watch and share videos</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">Full Name</label>
            <input
              type="text"
              placeholder="Full Name"
              {...register("fullname", {
                required: "Fullname is required",
              })}
              className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                errors.fullname ? "border-red-500 focus:border-red-500" : "border-neutral-800 focus:border-neutral-500"
              }`}
            />
            {errors.fullname && (
              <p className="text-xs text-red-500 mt-1">{errors.fullname.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">Username</label>
            <input
              type="text"
              placeholder="Username"
              {...register("username", {
                required: "Username is required",
              })}
              className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                errors.username ? "border-red-500 focus:border-red-500" : "border-neutral-800 focus:border-neutral-500"
              }`}
            />
            {errors.username && (
              <p className="text-xs text-red-500 mt-1">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
              })}
              className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                errors.email ? "border-red-500 focus:border-red-500" : "border-neutral-800 focus:border-neutral-500"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be min of 8 length",
                },
              })}
              className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                errors.password ? "border-red-500 focus:border-red-500" : "border-neutral-800 focus:border-neutral-500"
              }`}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Avatar Upload */}
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Avatar Image <span className="text-neutral-500">(Required)</span>
            </label>
            <input
              type="file"
              accept="image/*"
              {...register("avatar", {
                required: "Avatar image is required",
              })}
              className={`w-full text-xs text-neutral-400 bg-neutral-950 border rounded-xl file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-neutral-800 file:text-white hover:file:bg-neutral-700 cursor-pointer ${
                errors.avatar ? "border-red-500" : "border-neutral-800"
              }`}
            />
            {errors.avatar && (
              <p className="text-xs text-red-500 mt-1">{errors.avatar.message}</p>
            )}
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Cover Image <span className="text-neutral-500">(Required)</span>
            </label>
            <input
              type="file"
              accept="image/*"
              {...register("coverImage", {
                required: "Cover image is required",
              })}
              className={`w-full text-xs text-neutral-400 bg-neutral-950 border rounded-xl file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-neutral-800 file:text-white hover:file:bg-neutral-700 cursor-pointer ${
                errors.coverImage ? "border-red-500" : "border-neutral-800"
              }`}
            />
            {errors.coverImage && (
              <p className="text-xs text-red-500 mt-1">{errors.coverImage.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-white text-black font-semibold py-2.5 rounded-xl hover:bg-neutral-200 disabled:opacity-50 transition-colors duration-200 text-sm cursor-pointer"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-neutral-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-white hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
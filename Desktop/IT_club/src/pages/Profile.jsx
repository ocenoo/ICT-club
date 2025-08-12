// Profile.jsx
import React, { useState, useEffect, useRef } from "react";
import { auth, storage } from "@/firebase"; // ensure your firebase.js exports storage
import { updateProfile, sendPasswordResetEmail } from "firebase/auth";
import { ref as storageRef, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

function initialsFromName(name = "") {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const Profile = () => {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [passwordResetSent, setPasswordResetSent] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const fileInputRef = useRef();
  const navigate = useNavigate();

  // Wait for auth to be ready and populate fields
  useEffect(() => {
    setLoading(true);
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setLoading(false);
        navigate("/portal");
        return;
      }
      setDisplayName(user.displayName || "");
      setEmail(user.email || "");
      setPhotoURL(user.photoURL || null);
      setLoading(false);
    });
    return () => unsub();
  }, [navigate]);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("Not authenticated");
      await updateProfile(user, { displayName, photoURL });
      // Optionally show toast instead of alert
      alert("Profile updated!");
    } catch (err) {
      setError(err.message || "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordReset = async () => {
    setError(null);
    setPasswordResetSent(false);
    try {
      await sendPasswordResetEmail(auth, email);
      setPasswordResetSent(true);
    } catch (err) {
      setError(err.message || "Failed to send password reset");
    }
  };

  // click avatar to open file picker
  const onAvatarClick = () => {
    if (fileInputRef.current && !uploading) fileInputRef.current.click();
  };

  // file input change -> upload
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    setUploadProgress(0);

    try {
      const user = auth.currentUser;
      if (!user) throw new Error("Not authenticated");

      // create storage ref
      const storageReference = storageRef(storage, `profile_pictures/${user.uid}`);

      // include contentType metadata
      const metadata = { contentType: file.type || "image/jpeg" };

      const uploadTask = uploadBytesResumable(storageReference, file, metadata);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const percent = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(percent);
          // helpful debugging log
          // console.log("Upload progress:", percent);
        },
        (uploadError) => {
          console.error("Upload failed", uploadError);
          setError(uploadError.message || "Upload failed");
          setUploading(false);
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            // update local UI and auth profile
            setPhotoURL(downloadURL);
            await updateProfile(user, { photoURL: downloadURL });
            setUploading(false);
            setUploadProgress(100);
            alert("Profile picture updated");
          } catch (finalErr) {
            console.error("Post-upload error", finalErr);
            setError(finalErr.message || "Could not complete update");
            setUploading(false);
          }
        }
      );
    } catch (err) {
      console.error(err);
      setError(err.message || "Upload error");
      setUploading(false);
    } finally {
      // clear the input so re-uploading same file is allowed
      e.target.value = "";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin mr-2" />
        <span>Loading profile...</span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow mt-10">
      <h1 className="text-3xl font-semibold mb-8">My Profile</h1>

      {/* Avatar (clickable) */}
      <div className="flex items-center gap-6 mb-8">
        <div
          role="button"
          onClick={onAvatarClick}
          onKeyDown={(e) => e.key === "Enter" && onAvatarClick()}
          tabIndex={0}
          className={`w-28 h-28 rounded-full flex items-center justify-center border border-gray-300 cursor-pointer overflow-hidden ${
            uploading ? "opacity-70" : "hover:shadow-lg"
          }`}
          aria-label="Change profile picture"
        >
          {photoURL ? (
            <img src={photoURL} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-700 bg-gray-200">
              {initialsFromName(displayName) || "M"}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-sm text-gray-600">
            profile picture
          </div>
          {uploading && (
            <div className="text-xs text-gray-600">
              Uploading: {Math.round(uploadProgress)}%
            </div>
          )}
          {error && <div className="text-sm text-red-600">{error}</div>}
        </div>

        {/* hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={uploading}
        />
      </div>

      {/* Name */}
      <div className="mb-8">
        <label className="block text-gray-600 mb-1 font-medium" htmlFor="displayName">
          Name
        </label>
        <input
          id="displayName"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue"
          placeholder="Your name"
        />
        <p className="text-sm text-gray-500 mt-2">This is the name shown to others in the club.</p>
      </div>

      {/* Email */}
      <div className="mb-8">
        <label className="block text-gray-600 mb-1 font-medium" htmlFor="email">
          Email (cannot be changed here)
        </label>
        <input
          id="email"
          type="email"
          value={email}
          disabled
          className="w-full p-3 border rounded-md bg-gray-100 cursor-not-allowed"
        />
      </div>

      {/* Password reset */}
      <div className="mb-8">
        <p className="text-gray-700 mb-2 font-medium">Password</p>
        <Button variant="outline" onClick={handlePasswordReset} disabled={!email}>
          Send Password Reset Email
        </Button>
        {passwordResetSent && <p className="mt-2 text-green-600">Password reset email sent!</p>}
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving || uploading}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
};

export default Profile;

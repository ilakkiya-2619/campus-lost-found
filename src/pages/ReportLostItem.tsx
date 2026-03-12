import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Upload, Send } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { toast } from "sonner";

const ReportLostItem: React.FC = () => {
  const { addLostPost } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ itemName: "", description: "", location: "", dateLost: "", imageUrl: "" });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setForm(prev => ({ ...prev, imageUrl: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.imageUrl) {
      // Use a placeholder
      form.imageUrl = "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?w=300&h=200&fit=crop";
    }
    addLostPost(form);
    toast.success("Lost item reported successfully! Status: Pending");
    navigate("/my-posts");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Report Lost Item</h2>
        <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-card">
          {/* Image upload */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Upload Image</label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-input bg-muted/50 p-8 transition hover:border-primary hover:bg-accent/50">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="h-40 w-auto rounded-lg object-cover" />
              ) : (
                <>
                  <Upload size={32} className="mb-2 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Click to upload image</span>
                </>
              )}
              <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Item Name</label>
            <input type="text" required value={form.itemName} onChange={e => setForm(p => ({ ...p, itemName: e.target.value }))}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20"
              placeholder="e.g. MacBook Charger" />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Description</label>
            <textarea required value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20 min-h-[80px]"
              placeholder="Describe the item in detail..." />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Location</label>
            <input type="text" required value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20"
              placeholder="e.g. Library - 2nd Floor" />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Date Lost</label>
            <input type="date" required value={form.dateLost} onChange={e => setForm(p => ({ ...p, dateLost: e.target.value }))}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20" />
          </div>

          <button type="submit"
            className="inline-flex items-center gap-2 rounded-lg gradient-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-primary transition-all hover:opacity-90 active:scale-[0.98]">
            <Send size={16} /> Submit Report
          </button>
        </form>
      </div>
    </AppLayout>
  );
};

export default ReportLostItem;

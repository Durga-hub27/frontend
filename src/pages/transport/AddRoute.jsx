// frontend/src/pages/transport/AddRoute.jsx

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createRoute, fetchRoutes } from "../../api/transportApi";

const initialForm = {
  name: "",
  startLocation: "",
  endLocation: "",
  stops: "",
  duration: "",
  vehicleType: "",
  status: "Active"
};

const AddRoute = () => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createRoute(form);
      alert("Route created successfully!");
      // Reset form
      setForm(initialForm);
      // Optionally refresh routes list in parent components via a callback or re-fetch
    } catch (err) {
      alert(err.message || "Failed to create route");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="border-none shadow-xl bg-white/5 backdrop-blur-sm">
      <CardHeader className="border-b border-slate-50 pb-4">
        <CardTitle>Add New Transport Route</CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input name="name" placeholder="Route Name" value={form.name} onChange={handleChange} required />
          <Input name="startLocation" placeholder="Start Location" value={form.startLocation} onChange={handleChange} required />
          <Input name="endLocation" placeholder="End Location" value={form.endLocation} onChange={handleChange} required />
          <Input name="stops" placeholder="Stops (comma separated)" value={form.stops} onChange={handleChange} />
          <Input name="duration" placeholder="Duration (e.g., 45m)" value={form.duration} onChange={handleChange} />
          <Input name="vehicleType" placeholder="Vehicle Type" value={form.vehicleType} onChange={handleChange} />
          <Button type="submit" disabled={submitting} className="col-span-2 w-full bg-blue-600 hover:bg-blue-700 text-white">
            {submitting ? "Creating..." : "Create Route"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddRoute;

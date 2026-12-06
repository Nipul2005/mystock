import React from "react";
import { useState } from "react";
import { serviceCategories } from "../Common/services";

function Business() {
  const [formData, setFormData] = useState({
    businessName: "",
    businessCategory: "",
    serviceArea: "",
    websiteLink: "",
    instagram: "",
    facebook: "",
    linkedIn: "",
    logo: "",
    businessDescription: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <section className="bg-white border border-border rounded-3xl p-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
          <i className="ri-store-2-line text-2xl text-primary"></i>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-text-primary">
            Business Information
          </h2>

          <p className="text-text-secondary">
            Information visible to customers on your profile.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block mb-2 font-medium">Business Name</label>

          <input
            type="text"
            value={""}
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, businessName: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">serviceCategory</label>

          <select
            // value={user?.serviceCategory}
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, businessCategory: e.target.value })
            }
          >
            <option value="">Select Category</option>
            {serviceCategories.map((val, idx) => (
              <option value={`${val}`} key={idx}>
                {val}
              </option>
            ))}
            <option value="">Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">Service Area</label>

          <input
            type="text"
            placeholder="Delhi NCR"
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, serviceArea: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Website</label>

          <input
            type="url"
            placeholder="https://yourwebsite.com"
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, websiteLink: e.target.value })
            }
          />
        </div>
        <div className="md:col-span-2">
          <label className="block mb-2 font-medium">Business Description</label>

          <textarea
            rows={5}
            placeholder="Tell customers about your business, services, experience and why they should choose you..."
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary resize-none"
            onChange={(e) =>
              setFormData({ ...formData, businessDescription: e.target.value })
            }
          ></textarea>
        </div>

        <div>
          <label className="block mb-2 font-medium">Facebook</label>

          <input
            type="url"
            placeholder="https://facebook.com/yourbusiness"
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, facebook: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Instagram</label>

          <input
            type="url"
            placeholder="https://instagram.com/yourbusiness"
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, instagram: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">LinkedIn</label>

          <input
            type="url"
            placeholder="https://linkedin.com/company/yourbusiness"
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
            onChange={(e) =>
              setFormData({ ...formData, linkedIn: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Business Logo</label>

          <input
            type="file"
            className="w-full px-4 py-3 rounded-2xl border border-border bg-bg"
            onChange={(e) =>
              setFormData({ ...formData, logo: e.target.files?.[0] })
            }
          />
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={(e) => handleSubmit(e)}
          className="bg-primary text-white px-8 py-3 rounded-2xl font-medium"
        >
          Update Business
        </button>

        <button className="border border-border px-8 py-3 rounded-2xl font-medium">
          Preview Profile
        </button>
      </div>
    </section>
  );
}

export default Business;

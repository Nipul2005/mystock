import { serviceCategories } from "./services";

function ServiceCategory({ handler, serviceValue }) {
  return (
    <select
      name="serviceCategory"
      id="serviceCategory"
      value={serviceValue}
      onChange={handler}
      className="w-full px-4 py-3 rounded-2xl border border-border bg-bg outline-none focus:border-primary"
    >
      <option value="Select">Select your service</option>
      {serviceCategories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}

export default ServiceCategory;

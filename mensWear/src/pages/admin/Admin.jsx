import React, { useCallback, useEffect, useState } from "react";

function Admin() {
  const [category, setCategory] = useState("");
  const [slug, setSlug] = useState("");
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [product, setProduct] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Category: ${category} - Slug: ${slug}`);
  };

  const handleKeyValue = useCallback((fieldKey, fieldValue) => {
    setProduct((pro) => ({ ...pro, [fieldKey]: fieldValue }));
    setKey("");
    setValue("");
  }, []);

  // Log whenever product updates
  useEffect(() => {
    console.log("Updated Product:", product);
  }, [product]);

  return (
    <div className="flex justify-center flex-col w-[60%]">
      <form id="formSubmit" onSubmit={handleSubmit} className="bg-gray-200 rounded p-4">
        {/* category & slug */}
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl text-center">Category</h1>
          <label htmlFor="category">Category</label>
          <input
            type="text"
            placeholder="Category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <label htmlFor="slug">Slug</label>
          <input
            type="text"
            placeholder="Slug"
            name="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>

        {/* items */}
        <div className="mt-4 bg-white p-2 rounded">
          <h1>Items</h1>
          <TakingInput
            handleKeyValue={handleKeyValue}
            setKey={setKey}
            setValue={setValue}
            fieldKey={key}
            fieldValue={value}
          />
        </div>

        <div className="mt-4">
          <button form="formSubmit" type="submit" className="bg-blue-500 text-white p-2 rounded">
            Submit
          </button>
        </div>

        {/* show added key-value pairs */}
        <div className="mt-4 bg-gray-100 p-3 rounded">
          <h2 className="font-bold mb-2">Product Data:</h2>
          <pre>{JSON.stringify(product, null, 2)}</pre>
        </div>
      </form>
    </div>
  );
}

function TakingInput({ handleKeyValue, setKey, setValue, fieldValue, fieldKey }) {
  const [editToggle, setEditToggle] = useState(false);

  return (
    <>
      <input
        type="text"
        placeholder="key"
        value={fieldKey}
        onChange={(e) => setKey(e.target.value)}
      />
      <input
        type="text"
        placeholder="value"
        value={fieldValue}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="button" onClick={() => handleKeyValue(fieldKey, fieldValue)}>
        {editToggle ? "edit" : "add"}
      </button>
    </>
  );
}

export default Admin;

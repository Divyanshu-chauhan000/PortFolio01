import React, { useState } from "react";

const CreateProject = () => {
  const [form, setForm] = useState({
    image: "",
    title: "",
    description: "",
    techStack: [],
    GithubUrl: "",
    Live: "",
  });

  const [techInput, setTechInput] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addTech = () => {
    if (techInput.trim() !== "") {
      setForm({
        ...form,
        techStack: [...form.techStack, techInput],
      });
      setTechInput("");
    }
  };

  const removeTech = (index) => {
    const updated = form.techStack.filter((_, i) => i !== index);
    setForm({ ...form, techStack: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="min-h-screen bg-[#08090d] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-[#0e121a] border border-amber-500/20 p-8 rounded-2xl shadow-2xl w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-6 text-center">
          Create Project 🚀
        </h2>

        {/* Image */}
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl bg-[#131826] text-white border border-gray-700 focus:border-amber-400 focus:outline-none"
        />

        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Project Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl bg-[#131826] text-white border border-gray-700 focus:border-amber-400 focus:outline-none"
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Project Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl bg-[#131826] text-white border border-gray-700 focus:border-amber-400 focus:outline-none resize-none"
        />

        {/* Tech Stack */}
        <div className="mb-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Add Tech (React, Node...)"
              className="flex-1 p-3 rounded-xl bg-[#131826] text-white border border-gray-700 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={addTech}
              className="bg-amber-500 hover:bg-amber-400 px-5 rounded-xl text-black font-semibold transition"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {form.techStack.map((tech, index) => (
              <span
                key={index}
                className="bg-amber-500/15 border border-amber-500/30 px-3 py-1 rounded-full text-xs text-amber-300 flex items-center gap-2"
              >
                {tech}
                <button onClick={() => removeTech(index)}>✕</button>
              </span>
            ))}
          </div>
        </div>

        {/* GitHub */}
        <input
          type="text"
          name="GithubUrl"
          placeholder="GitHub URL"
          value={form.GithubUrl}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl bg-[#131826] text-white border border-gray-700 focus:border-amber-400 focus:outline-none"
        />

        {/* Live */}
        <input
          type="text"
          name="Live"
          placeholder="Live Project URL"
          value={form.Live}
          onChange={handleChange}
          className="w-full p-3 mb-6 rounded-xl bg-[#131826] text-white border border-gray-700 focus:border-amber-400 focus:outline-none"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black py-3.5 rounded-xl font-bold transition shadow-lg shadow-amber-500/25"
        >
          Create Project
        </button>
      </form>
    </div>
  );
};

export default CreateProject;
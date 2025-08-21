import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "./inputs/input";
import { API_PATHS } from "../utils/apiPaths";
import axiosInstance from "../utils/axiosinstance";
import Loader from "./loaders/loaders";
import { toast } from "react-hot-toast";

const CreateSessionForm = () => {
  const [formData, setFormData] = useState({
    role: "",
    experience: "",
    topicsToFocus: "",
    description: "",
    numberOfQuestions: 10,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (key, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleCreateSession = async (e) => {
    e.preventDefault();
    const { role, experience, topicsToFocus, description } = formData;

    if (!role || !experience || !topicsToFocus || !description) {
      setError("Please fill all the required fields.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      console.log(formData);
      const aiResponse = await axiosInstance.post(
        API_PATHS.AI.GENERATE_QUESTIONS,
        formData
      );
      console.log(aiResponse);
      const generatedQuestions = aiResponse.data;
    console.log({
        ...formData,
        questions: generatedQuestions,
      })

      const response = await axiosInstance.post(API_PATHS.SESSION.CREATE, {
        ...formData,
        questions: generatedQuestions,
      });
      
      if (response.data?.session?._id) {
        toast.success("Session created successfully!");
        navigate(`/interview-prep/${response.data?.session?._id}`);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      toast.error("Failed to create session");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center">
      <h3 className="text-lg font-semibold text-black">Create a Session</h3>
      <p className="text-xs text-slate-700 mt-[5px] mb-6">
        Enter session details to prepare for any interview
      </p>

      <form onSubmit={handleCreateSession}>
        <div className="grid grid-cols-1 gap-3">
          <Input
            value={formData.role}
            onChange={(e) => handleChange("role", e.target.value)}
            label="Role"
            placeholder="Enter your role (e.g: Fullstack Developer,Data Analyst"
            type="text"
          />

          <Input
            value={formData.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            label="Experience"
            placeholder="Enter your experience in the field in years"
            type="number"
          />

          <Input
            value={formData.topicsToFocus}
            onChange={(e) => handleChange("topicsToFocus", e.target.value)}
            label="Topics to Focus"
            placeholder="Enter topics (comma separated e.g : React,Node)"
            type="text"
          />

          <Input
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            label="Description"
            placeholder="Brief session description or specific goals"
            type="text"
          />

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button
            type="submit"
            className="btn-primary flex items-center justify-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Creating
              </>
            ) : (
              "Create Session"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateSessionForm;

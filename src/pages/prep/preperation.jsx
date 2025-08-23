import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/dashboardlayout";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuCircleAlert,
  LuListCollapse,
  LuLoader,
  LuArrowLeft,
} from "react-icons/lu";
import { toast } from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";
import RoleInfoHeader from "./components/roleinfoheader";
import QuestionCard from "@/components/Cards/questioncard";
import AIResponsePreview from "./components/airesponse";
import axiosInstance from "@/utils/axiosinstance";
import { API_PATHS } from "@/utils/apiPaths";
import axios from "axios";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";

// Configure dayjs plugins
dayjs.extend(advancedFormat);

// Helper function to format dates safely
const formatDate = (dateString) => {
  if (!dateString) return "Recently";

  try {
    const date = dayjs(dateString);
    if (date.isValid()) {
      return date.format("Do MMM YYYY");
    }
  } catch (error) {
    console.error("Date parsing error:", error);
  }

  return "Recently";
};

const Preperation = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [sessionData, setSessionData] = useState({});
  const [errorMsg, setErrorMsg] = useState("");

  const [openLearnMoreDrawer, setOpenLearnMoreDrawer] = useState(false);
  const [explanation, setExplanation] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isUpdateLoader, setIsUpdateLoader] = useState(false);
  const [isExplanationLoading, setIsExplanationLoading] = useState(false);
  const [isLoadMoreLoading, setIsLoadMoreLoading] = useState(false);

  const fetchSessionDetails = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(
        API_PATHS.SESSION.GET_ONE(sessionId)
      );
      setSessionData(response.data.session);
      console.log("Session Data:", response.data.session);
      console.log("Updated At:", response.data.session?.updatedAt);
      console.log("Created At:", response.data.session?.createdAt);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch session details");
    } finally {
      setIsLoading(false);
    }
  };
  const generateExplanation = async (question) => {
    toast("Scroll down , Explanation is being generated");
    try {
      setIsExplanationLoading(true);
      setSelectedQuestion(question);
      setOpenLearnMoreDrawer(true);

      const response = await axiosInstance.post(
        API_PATHS.AI.GENERATE_EXPLANATION,
        {
          question: question,
        }
      );

      if (response.data && response.data.explanation) {
        setExplanation(response.data.explanation);
      } else {
        toast.error("Failed to generate explanation");
      }
    } catch (error) {
      console.error("Error generating explanation:", error);
      toast.error("Failed to generate explanation , Please try again");
    } finally {
      setIsExplanationLoading(false);
    }
  };
  const togglePinStatus = async (questionId) => {
    try {
      setIsUpdateLoader(true);
      const response = await axiosInstance.post(
        API_PATHS.QUESTION.PIN(questionId)
      );
      if (response.data && response.data.question) {
        setSessionData((prevData) => ({
          ...prevData,
          questions: prevData.questions
            .map((q) =>
              q._id === questionId ? { ...q, isPinned: !q.isPinned } : q
            )
            .sort((a, b) => {
              if (a.isPinned && !b.isPinned) return -1;
              if (!a.isPinned && b.isPinned) return 1;
              return new Date(a.createdAt) - new Date(b.createdAt);
            }),
        }));
        toast.success(
          response.data.question.isPinned
            ? "Question pinned!"
            : "Question unpinned!"
        );
      }
    } catch (error) {
      console.log("Error:", error);
      toast.error("Failed to update pin status");
    } finally {
      setIsUpdateLoader(false);
    }
  };
  const uploadMoreQuestions = async () => {
    try {
      setIsLoadMoreLoading(true);

      if (
        !sessionData.role ||
        !sessionData.experience ||
        !sessionData.topicsToFocus ||
        !sessionData.description
      ) {
        toast.error("Session data is incomplete. Please refresh the page.");
        return;
      }

      const response = await axiosInstance.post(
        API_PATHS.AI.GENERATE_QUESTIONS,
        {
          role: sessionData.role,
          experience: sessionData.experience,
          topicsToFocus: sessionData.topicsToFocus,
          description: sessionData.description,
          numberOfQuestions: 3,
        }
      );

      console.log("AI Response:", response.data);

      let questionsArray = null;
      if (Array.isArray(response.data)) {
        questionsArray = response.data;
      } else if (
        response.data &&
        response.data.questions &&
        Array.isArray(response.data.questions)
      ) {
        questionsArray = response.data.questions;
      }

      if (questionsArray && questionsArray.length > 0) {
        const addQuestionsResponse = await axiosInstance.post(
          API_PATHS.QUESTION.ADD_TO_SESSION,
          {
            sessionId: sessionId,
            questions: questionsArray,
          }
        );

        console.log("Add Questions Response:", addQuestionsResponse.data);

        if (addQuestionsResponse.data) {
          await fetchSessionDetails();
          toast.success(`Added ${questionsArray.length} new questions!`);
        }
      } else {
        console.error("Invalid response format:", response.data);
        toast.error("Failed to generate questions - invalid response format");
      }
    } catch (error) {
      console.error("Error adding more questions:", error);
      if (error.response) {
        console.error("Error response:", error.response.data);
      }
      toast.error("Failed to add more questions, Try again");
    } finally {
      setIsLoadMoreLoading(false);
    }
  };

  useEffect(() => {
    if (sessionId) {
      fetchSessionDetails();
    }

    return () => {};
  }, [sessionId]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <LuLoader className="animate-spin text-2xl text-amber-500" />
            <span className="text-gray-600">Loading session...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <RoleInfoHeader
        role={sessionData?.role || "Front end devolper"}
        topicsToFocus={sessionData?.topicsToFocus || "Variable , data"}
        experience={sessionData?.experience || " 2 years"}
        questions={sessionData?.questions?.length || "5"}
        description={sessionData?.description || "hihihi"}
        lastUpdated={formatDate(sessionData.updatedAt || sessionData.createdAt)}
      />

      <div className="max-w-6xl mx-auto pt-4 pb-4 px-4 md:px-0">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-amber-600 transition-colors"
          >
            <LuArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Dashboard</span>
          </button>
        </div>

        <h2 className="text-lg font-semibold text-black">Interview Q & A</h2>
        <div className="grid grid-cols-12 gap-4 mt-5 mb-10">
          <div
            className={`col-span-12 ${
              openLearnMoreDrawer ? "md:col-span-7" : "md:col-span-8"
            }`}
          >
            <AnimatePresence>
              {sessionData?.questions?.map((data, index) => {
                return (
                  <React.Fragment key={`wrapper-${data._id || index}`}>
                    <motion.div
                      key={`ques-${data._id || index}`}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.4,
                        type: "spring",
                        stiffness: 100,
                        delay: index * 0.1,
                        damping: 15,
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      layout
                      layoutId={`question-${data._id || index}`}
                    >
                      <QuestionCard
                        question={data?.question}
                        answer={data?.answer}
                        onLearnMore={() => generateExplanation(data.question)}
                        isPinned={data?.isPinned}
                        onTogglePin={() => togglePinStatus(data?._id)}
                        isPinning={isUpdateLoader}
                      />
                    </motion.div>

                    <AnimatePresence key={`exp-${data._id || index}`}>
                      {openLearnMoreDrawer && (
                        <motion.div
                          initial={{ opacity: 0, x: 100 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 100 }}
                          transition={{
                            duration: 0.3,
                            type: "spring",
                            stiffness: 100,
                          }}
                          className={`col-span-12 md:col-span-5 min-[480px]:hidden ${
                            selectedQuestion !== data.question ? "hidden" : ""
                          }`}
                        >
                          <div className="bg-white border-2 border-amber-100 rounded-2xl shadow-lg p-6 sticky top-24">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-lg font-semibold text-gray-800">
                                Detailed Explanation
                              </h3>
                              <button
                                onClick={() => {
                                  setOpenLearnMoreDrawer(false);
                                  setExplanation(null);
                                  setSelectedQuestion(null);
                                }}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                              >
                                ✕
                              </button>
                            </div>

                            {selectedQuestion && (
                              <div className="mb-4 p-3 bg-amber-50 rounded-lg">
                                <h4 className="font-medium text-gray-800 mb-2">
                                  Question:
                                </h4>
                                <p className="text-gray-700 text-sm">
                                  {selectedQuestion}
                                </p>
                              </div>
                            )}

                            {isExplanationLoading ? (
                              <div className="flex items-center justify-center py-12">
                                <div className="flex items-center gap-3">
                                  <LuLoader className="animate-spin text-2xl text-amber-500" />
                                  <span className="text-gray-600">
                                    Generating explanation...
                                  </span>
                                </div>
                              </div>
                            ) : explanation ? (
                              <div className="prose prose-sm max-w-none">
                                <AIResponsePreview content={explanation} />
                              </div>
                            ) : (
                              <div className="text-center py-12 text-gray-500">
                                <LuCircleAlert className="text-4xl mx-auto mb-3 text-gray-300" />
                                <p>
                                  Server down. Click "Learn More" again on the
                                  question to see detailed explanations
                                </p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                );
              })}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center mt-8"
            >
              <button
                onClick={uploadMoreQuestions}
                disabled={isLoadMoreLoading}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoadMoreLoading ? (
                  <>
                    <LuLoader className="animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <LuListCollapse />
                    Load More Questions
                  </>
                )}
              </button>
            </motion.div>
          </div>

          <AnimatePresence>
            {openLearnMoreDrawer && (
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
                className="col-span-12 md:col-span-5 max-[480px]:hidden"
              >
                <div className="bg-white border-2 border-amber-100 rounded-2xl shadow-lg p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Detailed Explanation
                    </h3>
                    <button
                      onClick={() => {
                        setOpenLearnMoreDrawer(false);
                        setExplanation(null);
                        setSelectedQuestion(null);
                      }}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  {selectedQuestion && (
                    <div className="mb-4 p-3 bg-amber-50 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">
                        Question:
                      </h4>
                      <p className="text-gray-700 text-sm">
                        {selectedQuestion}
                      </p>
                    </div>
                  )}

                  {isExplanationLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="flex items-center gap-3">
                        <LuLoader className="animate-spin text-2xl text-amber-500" />
                        <span className="text-gray-600">
                          Generating explanation...
                        </span>
                      </div>
                    </div>
                  ) : explanation ? (
                    <div className="prose prose-sm max-w-none">
                      <AIResponsePreview content={explanation} />
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <LuCircleAlert className="text-4xl mx-auto mb-3 text-gray-300" />
                      <p>
                        Server down .Click "Learn More" again on the question to
                        see detailed explanations
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Preperation;

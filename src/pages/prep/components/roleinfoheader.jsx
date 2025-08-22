import { Clock, Target, BookOpen, MessageSquare, Calendar } from "lucide-react"
import { Badge } from "../../../components/ui/badge"
import { Card } from "../../../components/ui/card"

const RoleInfoHeader = ({ role, topicsToFocus, experience, questions, description, lastUpdated }) => {

 const formatDate = (dateString) => {
  if (!dateString) return "Not available"
  const cleaned = dateString.replace(/(\d+)(st|nd|rd|th)/, "$1")
  const date = new Date(cleaned)
  if (isNaN(date)) return "Invalid Date"
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

  const getExperienceColor = (exp) => {
    if (!exp) return "bg-gray-100 text-gray-700"
    const level = exp.toLowerCase()
    if (level.includes("senior") || level.includes("lead")) return "bg-[#FF9324] text-white"
    if (level.includes("mid") || level.includes("intermediate")) return "bg-[#e99a4b] text-white"
    return "bg-amber-100 text-amber-800"
  }

  return (
    <div className="w-full bg-gradient-to-br from-white via-amber-50/30 to-orange-50/50 border-b border-amber-100">
      <div className="max-w-6xl mx-auto px-6 py-8 max-[480px]:px-4 max-[480px]:py-6">
       
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 bg-gradient-to-b from-[#FF9324] to-[#e99a4b] rounded-full"></div>
              <h1 className="text-3xl lg:text-4xl max-[480px]:text-2xl font-bold text-gray-900 leading-tight">
                {role || "Interview Preparation"}
              </h1>
            </div>

            {description && <p className="text-gray-600 text-lg max-[480px]:text-base leading-relaxed max-w-3xl">{description}</p>}
          </div>

          <div className="flex items-center gap-2 text-sm max-[480px]:text-xs text-gray-500">
            <Calendar className="w-4 h-4 max-[480px]:w-3.5 max-[480px]:h-3.5" />
            <span>Last updated: {formatDate(lastUpdated)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 max-[480px]:p-3 bg-white/80 backdrop-blur-sm border-amber-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 max-[480px]:gap-2">
              <div className="p-2 max-[480px]:p-1.5 bg-[#FF9324]/10 rounded-lg">
                <Target className="w-5 h-5 max-[480px]:w-4 max-[480px]:h-4 text-[#FF9324]" />
              </div>
              <div>
                <p className="text-sm max-[480px]:text-xs text-gray-500 font-medium">Experience Level</p>
                <Badge className={`mt-1 text-sm max-[480px]:text-xs ${getExperienceColor(experience)}`}>{experience || "Not specified"}</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4 max-[480px]:p-3 bg-white/80 backdrop-blur-sm border-amber-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 max-[480px]:gap-2">
              <div className="p-2 max-[480px]:p-1.5 bg-[#e99a4b]/10 rounded-lg">
                <MessageSquare className="w-5 h-5 max-[480px]:w-4 max-[480px]:h-4 text-[#e99a4b]" />
              </div>
              <div>
                <p className="text-sm max-[480px]:text-xs text-gray-500 font-medium">Questions</p>
                <p className="text-2xl max-[480px]:text-xl font-bold text-gray-900">{questions || "0"}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 max-[480px]:p-3 bg-white/80 backdrop-blur-sm border-amber-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 max-[480px]:gap-2">
              <div className="p-2 max-[480px]:p-1.5 bg-amber-500/10 rounded-lg">
                <BookOpen className="w-5 h-5 max-[480px]:w-4 max-[480px]:h-4 text-amber-600" />
              </div>
              <div>
                <p className="text-sm max-[480px]:text-xs text-gray-500 font-medium">Focus Areas</p>
                <p className="text-2xl max-[480px]:text-xl font-bold text-gray-900">
                  {Array.isArray(topicsToFocus) ? topicsToFocus.length : topicsToFocus ? 1 : 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 max-[480px]:p-3 bg-white/80 backdrop-blur-sm border-amber-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 max-[480px]:gap-2">
              <div className="p-2 max-[480px]:p-1.5 bg-green-100 rounded-lg">
                <Clock className="w-5 h-5 max-[480px]:w-4 max-[480px]:h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm max-[480px]:text-xs text-gray-500 font-medium">Session Status</p>
                <Badge className="mt-1 text-sm max-[480px]:text-xs bg-green-100 text-green-700">Active</Badge>
              </div>
            </div>
          </Card>
        </div>

        {topicsToFocus && (
          <div className="mt-6 p-4 max-[480px]:p-3 bg-gradient-to-r from-[#FF9324]/5 to-[#e99a4b]/5 rounded-xl border border-amber-100">
            <h3 className="text-lg max-[480px]:text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Target className="w-5 h-5 max-[480px]:w-4 max-[480px]:h-4 text-[#FF9324]" />
              Focus Areas for This Session
            </h3>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(topicsToFocus) ? (
                topicsToFocus.map((topic, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="bg-white border-[#FF9324]/30 text-gray-700 hover:bg-[#FF9324]/10 transition-colors text-sm max-[480px]:text-xs"
                  >
                    {topic}
                  </Badge>
                ))
              ) : (
                <Badge variant="outline" className="bg-white border-[#FF9324]/30 text-gray-700 text-sm max-[480px]:text-xs">
                  {topicsToFocus}
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RoleInfoHeader

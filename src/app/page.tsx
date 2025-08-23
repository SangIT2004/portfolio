"use client"

import { useState, useEffect } from "react"
import { Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Database, Globe, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "projects", "skills", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  // ==================== PHẦN KỸ NĂNG - SỬA TẠI ĐÂY ====================
  // Để thay đổi kỹ năng: sửa tên, level (0-100), và màu sắc
  const skills = [
    { name: "HTML5", level: 90, color: "bg-orange-500" },
    { name: "CSS3", level: 85, color: "bg-blue-500" },
    { name: "JavaScript", level: 80, color: "bg-yellow-500" },
    { name: "React", level: 75, color: "bg-cyan-500" },
    { name: "Java", level: 70, color: "bg-red-500" },
    { name: "Python", level: 65, color: "bg-green-500" },
    { name: "Node.js", level: 60, color: "bg-emerald-500" },
    { name: "MySQL", level: 70, color: "bg-blue-600" },
  ]

  // ==================== PHẦN DỰ ÁN - SỬA TẠI ĐÂY ====================
  // Để thay đổi dự án: sửa title, description, technologies, github, demo
  const projects = [
    {
      title: "E-Commerce Website",
      description: "Trang web thương mại điện tử hoàn chỉnh với giỏ hàng, thanh toán và quản lý sản phẩm.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/username/ecommerce-project", // Thay username bằng GitHub của bạn
      demo: "https://demo-ecommerce.vercel.app", // Thay bằng link demo thật
      image: "/placeholder.svg?height=200&width=400&text=E-Commerce+Project",
    },
    {
      title: "Task Management App",
      description: "Ứng dụng quản lý công việc với tính năng drag & drop, deadline tracking và team collaboration.",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      github: "https://github.com/username/task-manager", // Thay username bằng GitHub của bạn
      demo: "https://task-manager-demo.netlify.app", // Thay bằng link demo thật
      image: "/placeholder.svg?height=200&width=400&text=Task+Manager",
    },
    {
      title: "Weather Forecast App",
      description: "Ứng dụng dự báo thời tiết với giao diện đẹp mắt và tích hợp API thời tiết thực tế.",
      technologies: ["JavaScript", "Weather API", "CSS3"],
      github: "https://github.com/username/weather-app", // Thay username bằng GitHub của bạn
      demo: "https://weather-forecast-demo.github.io", // Thay bằng link demo thật
      image: "/placeholder.svg?height=200&width=400&text=Weather+App",
    },
    {
      title: "Student Management System",
      description: "Hệ thống quản lý sinh viên với Java Swing, kết nối cơ sở dữ liệu MySQL.",
      technologies: ["Java", "Swing", "MySQL", "JDBC"],
      github: "https://github.com/username/student-management", // Thay username bằng GitHub của bạn
      demo: null, // Không có demo cho dự án desktop
      image: "/placeholder.svg?height=200&width=400&text=Student+Management",
    },
  ]

  // ==================== THÔNG TIN LIÊN HỆ - SỬA TẠI ĐÂY ====================
  const contactInfo = {
    email: "2212451@dlu.edu.vn", // Thay bằng email của bạn
    linkedin: "...", // Thay bằng LinkedIn của bạn
    github: "https://github.com/SangIT2004", // Thay bằng GitHub của bạn
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-cyan-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* ==================== LOGO/TÊN TRANG - SỬA TẠI ĐÂY ==================== */}
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Portfolio {/* Thay "Portfolio" bằng tên bạn muốn */}
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {["about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize font-medium transition-colors hover:text-purple-600 ${
                    activeSection === section ? "text-purple-600" : "text-gray-600"
                  }`}
                >
                  {section === "about"
                    ? "Giới thiệu"
                    : section === "projects"
                      ? "Dự án"
                      : section === "skills"
                        ? "Kỹ năng"
                        : "Liên hệ"}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              {["about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left py-2 capitalize font-medium text-gray-600 hover:text-purple-600"
                >
                  {section === "about"
                    ? "Giới thiệu"
                    : section === "projects"
                      ? "Dự án"
                      : section === "skills"
                        ? "Kỹ năng"
                        : "Liên hệ"}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="relative">
                {/* ==================== ẢNH ĐẠI DIỆN - SỬA TẠI ĐÂY ==================== */}
                <div className="w-80 h-80 mx-auto rounded-full overflow-hidden border-8 border-white shadow-2xl">
                  <img
                    src="/profile.jpg" // Thay bằng đường dẫn ảnh của bạn trong thư mục public
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-500 to-cyan-500 text-white p-4 rounded-full shadow-lg">
                  <Code size={32} />
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 text-center lg:text-left">
              {/* ==================== THÔNG TIN CÁ NHÂN - SỬA TẠI ĐÂY ==================== */}
              <h1 className="text-5xl font-bold text-gray-800 mb-4">
                Xin chào! Tôi là{" "}
                <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                  Nguyễn Hoàng Sang {/* Thay bằng tên thật của bạn */}
                </span>
              </h1>
              <h2 className="text-2xl text-gray-600 mb-6">Sinh viên Công nghệ Thông tin DLU</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {/* Thay đổi mô tả bản thân tại đây */}
                Tôi là sinh viên năm 3 chuyên ngành Công nghệ Thông tin tại Đại học ABC. Đam mê phát triển web và ứng
                dụng di động, luôn học hỏi các công nghệ mới để tạo ra những sản phẩm có ý nghĩa và hữu ích cho cộng
                đồng.
              </p>

              {/* ==================== TAGS KỸ NĂNG CHÍNH - SỬA TẠI ĐÂY ==================== */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium">
                  Frontend Developer {/* Thay bằng chuyên môn của bạn */}
                </span>
                <span className="px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full font-medium">
                  Backend Developer {/* Thay bằng chuyên môn của bạn */}
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium">
                  Mobile Developer {/* Thay bằng chuyên môn của bạn */}
                </span>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                <Button
                  className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
                  onClick={() => scrollToSection("contact")}
                >
                  <Mail className="mr-2" size={18} />
                  Liên hệ
                </Button>
                <Button
                  variant="outline"
                  className="border-purple-300 text-purple-600 hover:bg-purple-50 bg-transparent"
                >
                  Tải CV {/* Bạn có thể thêm link tải CV tại đây */}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Dự án của tôi</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Những dự án tôi đã thực hiện trong quá trình học tập và phát triển kỹ năng lập trình
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-gray-800">{project.title}</CardTitle>
                  <CardDescription className="text-gray-600">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-to-r from-purple-100 to-cyan-100 text-purple-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="mr-2" size={16} />
                      GitHub
                    </Button>
                    {project.demo && (
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-purple-600 to-cyan-600"
                        onClick={() => window.open(project.demo, "_blank")}
                      >
                        <ExternalLink className="mr-2" size={16} />
                        Demo
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Kỹ năng</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Các công nghệ và ngôn ngữ lập trình tôi đã học và đang sử dụng
            </p>
          </div>

          {/* ==================== DANH MỤC KỸ NĂNG - SỬA TẠI ĐÂY ==================== */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Globe className="mx-auto mb-4 text-blue-500" size={48} />
              <h3 className="font-semibold text-gray-800 mb-2">Frontend</h3>
              <p className="text-gray-600 text-sm">HTML, CSS, JavaScript, React, Vue.js</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Database className="mx-auto mb-4 text-green-500" size={48} />
              <h3 className="font-semibold text-gray-800 mb-2">Backend</h3>
              <p className="text-gray-600 text-sm">Node.js, Java, Python, Express</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Database className="mx-auto mb-4 text-purple-500" size={48} />
              <h3 className="font-semibold text-gray-800 mb-2">Database</h3>
              <p className="text-gray-600 text-sm">MySQL, MongoDB, Firebase</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Smartphone className="mx-auto mb-4 text-orange-500" size={48} />
              <h3 className="font-semibold text-gray-800 mb-2">Mobile</h3>
              <p className="text-gray-600 text-sm">React Native, Flutter</p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-gray-800">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gradient-to-r from-purple-600 to-cyan-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Liên hệ với tôi</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Hãy kết nối với tôi để thảo luận về các cơ hội hợp tác hoặc dự án thú vị!
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* ==================== THÔNG TIN LIÊN HỆ HIỂN THỊ - SỬA TẠI ĐÂY ==================== */}
              <Card className="text-center p-8 hover:shadow-xl transition-shadow bg-white/10 backdrop-blur-sm border-white/20">
                <Mail className="mx-auto mb-4 text-white" size={48} />
                <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                <p className="text-purple-100">{contactInfo.email}</p>
              </Card>

              <Card className="text-center p-8 hover:shadow-xl transition-shadow bg-white/10 backdrop-blur-sm border-white/20">
                <Linkedin className="mx-auto mb-4 text-white" size={48} />
                <h3 className="text-xl font-semibold text-white mb-2">LinkedIn</h3>
                <p className="text-purple-100">{contactInfo.linkedin}</p>
              </Card>

              <Card className="text-center p-8 hover:shadow-xl transition-shadow bg-white/10 backdrop-blur-sm border-white/20">
                <Github className="mx-auto mb-4 text-white" size={48} />
                <h3 className="text-xl font-semibold text-white mb-2">GitHub</h3>
                <p className="text-purple-100">{contactInfo.github}</p>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-8 py-3"
                onClick={() => window.open(`mailto:${contactInfo.email}`, "_blank")}
              >
                <Mail className="mr-2" size={20} />
                Gửi email cho tôi
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          {/* ==================== FOOTER - SỬA TẠI ĐÂY ==================== */}
          <p className="text-gray-400">© 2025 Nguyễn Hoàng Sang. Được thiết kế với ❤️ và Next.js</p>
        </div>
      </footer>
    </div>
  )
}

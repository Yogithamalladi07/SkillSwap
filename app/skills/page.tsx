"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";

interface Student {
  id: string;
  name: string;
  avatar: string;
  major: string;
  rating: number;
  category: "Coding" | "Design" | "Languages" | "Music";
  skills: string[];
  department: string;
  format: "Online" | "In-Person";
  tagColor: string;
}

export default function BrowseSkillsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["Coding", "Design", "Languages", "Music"]);
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedFormat, setSelectedFormat] = useState<"Any" | "Online" | "In-Person">("Any");

  const students: Student[] = [
    {
      id: "1",
      name: "Sarah J.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDus3E173GBq_tcXhhVFgkOqMtyUUO6bgbhLaUwU77fnjweYigxljs_VBwRufyDyrFuP_fJortYO8GHN--148FGkjfcihLrVpk1IDkz01CPG1RkREbU6tl0KM97hE95VQE9bATfUgs0Rd6DrNUwiN5LKQtw-X29b_vW8Gdr687RmagMf2Wv5zqJojl069YWWpWenCTTwi-k8b-TJDzPidEvAtInBgyw0lECQlbZJzmXKfe9oWIGHRyEOa3RXfycckPTBW8BD18J7A",
      major: "Computer Science",
      rating: 4.9,
      category: "Coding",
      skills: ["React.js", "Python", "Data Structures"],
      department: "Computer Science",
      format: "Online",
      tagColor: "bg-primary-fixed text-on-primary-fixed",
    },
    {
      id: "2",
      name: "David K.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCry45o6my2891yXda_4eEx5jjJKRSRCzST0VO2DxO4smWc-_ON7iS004C5uxFYscUY8jPcwU8P3yfR6pV0X9LkNEAbIEu37zqjG6sltG8RztwH_KtHjGdJJE4XGRmkbVcRwWjLk1CydtR8FOPqq1I90JIhhQPELToJ_gsg9BJhFbBZ7MptC0kyxu9mI3JVE7YQdcysRCNfoGmENHT1i8fZW6HEqPBk0PQuBjXWZptzNfUTYuWcVvy_adecVzveTHTcs3rg10QN8X8",
      major: "Fine Arts",
      rating: 4.7,
      category: "Design",
      skills: ["Figma", "UI/UX", "Photoshop"],
      department: "Arts & Humanities",
      format: "In-Person",
      tagColor: "bg-error-container text-on-error-container",
    },
    {
      id: "3",
      name: "Elena R.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsSjv2nU7qX1k0OrgPRbdhzf9ukO4GsP233aW1XqYP4cp3-PeCLMtWc_jPub3vd5KezHl2iVdg71qdnopbv6fTIvxVeygdaAhOYb4fcktCyPtC3sxTBrDD_H_X59SLv_b5pLLiO1qFtNB1VKXhJEFegBh0GNP0xgYYoFzbDf1NicW75NgIB3N_S8sROoQgVajEUw6ql3Pk9-sIpRptg0jZFopCw519A62urpxGeJ6QLOfhYo_XBzM6iIulsBXLQNT_Th2cWfsIkBg",
      major: "Linguistics",
      rating: 5.0,
      category: "Languages",
      skills: ["Spanish", "French", "German"],
      department: "Arts & Humanities",
      format: "Online",
      tagColor: "bg-secondary-fixed text-on-secondary-fixed",
    },
    {
      id: "4",
      name: "Marcus T.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrv3EopNb-cMuAB_UWnlvj_DnI1JtIN-wGN6GHL3KfDNNN4-x_UqYBS1T92U3P8xAuYMsf5ScIMZpJpQyXO0wNLxY9j4oFs-QV05ST8Ev2owR17En-XnA0ccl-KHZR4yadoKthPL3SZL4cC9AcOftnHzy46TAlDLpdihTehTJCbr9tnoo6Zrs_HRw7LXo3PGFnGxGBSraq21p_4G8jfmKV5V-8GyJzM8jFW-HwNQtQ5aMwAixumVCupMRtJ9RXwiHnEAFEiHIl9Sw",
      major: "Applied Mathematics",
      rating: 4.8,
      category: "Coding",
      skills: ["Calculus", "MATLAB", "Statistics"],
      department: "Computer Science",
      format: "In-Person",
      tagColor: "bg-primary-fixed text-on-primary-fixed",
    },
    {
      id: "5",
      name: "Chloe W.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuArAU56RJU4YYL0DdPEskGWSfpcxK1Z-C0f1s6yv2dzChdaKaZ_9Ayv0v-YmBX9N3NqtBhk5SaJ9CGVvLplb8LREwSVd4i9HWNxRQ8jOUPBuDpXY45V56P3JyWxKtNlOXY2lYjqRy8h5CfA_7PZVas3tE7X0TDDPn5M2F2vah61WyeSbXNFog_CBgrkVQ3unj4jAJzXhuYcQCrSyLfaKMdCWudLdFCFdtfN4x9uDjadMjIaS6w29fmqVDrHOuK60YHhyu2jN9spm_I",
      major: "Musicology",
      rating: 4.9,
      category: "Music",
      skills: ["Piano Basics", "Music Theory", "Violin"],
      department: "Arts & Humanities",
      format: "In-Person",
      tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
    }
  ];

  const handleCategoryToggle = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        student.major.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategories.includes(student.category);

      const matchesDepartment =
        selectedDepartment === "All Departments" || student.department === selectedDepartment;

      const matchesFormat =
        selectedFormat === "Any" || student.format === selectedFormat;

      return matchesSearch && matchesCategory && matchesDepartment && matchesFormat;
    });
  }, [searchQuery, selectedCategories, selectedDepartment, selectedFormat]);

  return (
    <DashboardLayout>
      <div className="flex-1 flex flex-col lg:flex-row gap-gutter h-full overflow-hidden text-left mt-4">
        
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-stack-lg overflow-y-auto pr-1">
          <div className="glass-panel rounded-xl p-stack-md bg-white">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md">Filters</h3>
            
            {/* Category Filter */}
            <div className="mb-stack-md">
              <h4 className="font-label-md text-label-md text-on-surface-variant mb-unit">Category</h4>
              <div className="space-y-2">
                {["Coding", "Design", "Languages", "Music"].map((cat) => (
                  <label key={cat} className="flex items-center space-x-2 cursor-pointer text-sm">
                    <input
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryToggle(cat)}
                      className="form-checkbox text-primary rounded border-outline-variant focus:ring-primary focus:ring-opacity-50 w-4 h-4"
                      type="checkbox"
                    />
                    <span className="font-body-md text-body-md text-on-surface">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Department Filter */}
            <div className="mb-stack-md">
              <h4 className="font-label-md text-label-md text-on-surface-variant mb-unit">Department</h4>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2 font-body-md text-body-md text-on-surface focus:ring-1 focus:ring-primary focus:border-primary"
              >
                <option>All Departments</option>
                <option>Computer Science</option>
                <option>Arts &amp; Humanities</option>
                <option>Business</option>
              </select>
            </div>

            {/* Format Filter */}
            <div>
              <h4 className="font-label-md text-label-md text-on-surface-variant mb-unit">Format</h4>
              <div className="flex flex-col space-y-2 text-sm">
                {(["Any", "Online", "In-Person"] as const).map((fmt) => (
                  <label key={fmt} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      checked={selectedFormat === fmt}
                      onChange={() => setSelectedFormat(fmt)}
                      className="form-radio text-primary focus:ring-primary w-4 h-4"
                      name="format"
                      type="radio"
                    />
                    <span className="font-body-md text-body-md text-on-surface">{fmt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Browse Panel */}
        <div className="flex-1 min-w-0 flex flex-col gap-stack-md overflow-hidden pb-16 lg:pb-0">
          
          {/* Search Header */}
          <div className="glass-panel rounded-xl p-stack-md bg-white flex items-center shrink-0">
            <span className="material-symbols-outlined text-outline mr-3">search</span>
            <input
              className="flex-grow bg-transparent border-none focus:ring-0 font-body-lg text-body-lg text-on-surface placeholder-outline-variant p-0 outline-none"
              placeholder="Search by skill or major..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-primary-container text-on-primary-container font-label-md text-label-md px-4 py-2 rounded-lg ml-3 hover:opacity-90 transition-opacity cursor-pointer">
              Search
            </button>
          </div>

          {/* Mobile Filter Chips */}
          <div className="lg:hidden overflow-x-auto pb-2 -mx-margin-mobile px-margin-mobile flex gap-2 shrink-0">
            <button
              onClick={() => setSelectedCategories(["Coding", "Design", "Languages", "Music"])}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full font-label-md text-caption shadow-sm ${
                selectedCategories.length === 4 ? "bg-primary text-on-primary" : "bg-white text-on-surface border border-outline-variant/30"
              }`}
            >
              All
            </button>
            {["Coding", "Design", "Languages"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategories([cat])}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full font-label-md text-caption shadow-sm ${
                  selectedCategories.length === 1 && selectedCategories[0] === cat
                    ? "bg-primary text-on-primary"
                    : "bg-white text-on-surface border border-outline-variant/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Student Grid (Scrollable) */}
          <div className="flex-grow overflow-y-auto pr-1">
            {filteredStudents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter pb-6">
                {filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    className="glass-panel rounded-xl overflow-hidden bg-white hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-sm hover:shadow-md"
                  >
                    <div className="h-24 bg-surface-variant relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-fixed-dim/50 to-secondary-fixed/50"></div>
                      <div className="absolute -bottom-10 left-4 w-20 h-20 rounded-full border-4 border-white overflow-hidden bg-white shadow-sm">
                        <img
                          alt={student.name}
                          className="w-full h-full object-cover"
                          src={student.avatar}
                        />
                      </div>
                    </div>
                    
                    <div className="pt-12 px-stack-md pb-stack-md flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-headline-md text-headline-md text-on-surface leading-tight">{student.name}</h3>
                          <p className="font-caption text-caption text-on-surface-variant">{student.major}</p>
                        </div>
                        <div className="flex items-center bg-surface-container-high px-2 py-1 rounded-full">
                          <span className="material-symbols-outlined text-[#FFB400] text-[16px] mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>
                            star
                          </span>
                          <span className="font-label-md text-label-md text-on-surface">{student.rating}</span>
                        </div>
                      </div>
                      
                      <div className="mt-stack-sm mb-stack-md flex-1 text-left">
                        <p className="font-label-md text-label-md text-on-surface mb-1">Offering:</p>
                        <div className="flex flex-wrap gap-2">
                          {student.skills.map((skill) => (
                            <span
                              key={skill}
                              className={`px-2 py-1 rounded-md font-caption text-[11px] ${student.tagColor}`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div className="mt-3 text-xs text-on-surface-variant flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">location_on</span>
                          {student.format} • {student.department}
                        </div>
                      </div>
                      
                      <Link href={`/profile?id=${student.id}`} className="w-full bg-transparent border-2 border-secondary text-secondary font-label-md text-label-md py-2 rounded-xl hover:bg-secondary hover:text-white transition-colors text-center block">
                        View Profile
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-surface-container-high">
                <span className="material-symbols-outlined text-5xl text-outline-variant mb-2">search_off</span>
                <p className="text-on-surface-variant font-body-lg">No peers found matching your filters.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategories(["Coding", "Design", "Languages", "Music"]);
                    setSelectedDepartment("All Departments");
                    setSelectedFormat("Any");
                  }}
                  className="mt-4 bg-primary text-on-primary font-label-md text-label-md px-4 py-2 rounded-lg cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}

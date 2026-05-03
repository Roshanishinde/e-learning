import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./SubjectList.css";


const subjectsData = {
  CO: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311305", name: "Basic Science" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311008", name: "Engineering Graphics" },
      { code: "311002", name: "Engineering Workshop Practice" },
      { code: "311001", name: "Fundamental of ICT" },
      { code: "311003", name: "Yoga and Meditation" },
    ],

    2: [
      { code: "312001", name: "Linux Basics" },
      { code: "312002", name: "Professional Communication" },
      { code: "312003", name: "Social and Life Skills" },
      { code: "312004", name: "Web Page Designing" },
      { code: "312301", name: "Applied Mathematics" },
      { code: "312302", name: "Basic Electrical & Electronics engg" },
      { code: "312303", name: "Programming in C" },
    ],

    3: [
      { code: "313301", name: "Data Structure Using C" },
      { code: "313302", name: "Database Managment System (DBMS)" },
      { code: "313303", name: "Digital Techniques" },
      { code: "313304", name: "Object Oriented Programming Using C++" },
      { code: "313001", name: "Computer Graphics" },
      { code: "313002", name: "Essence of Indian Constitution" },
    ],

    4: [
      { code: "314301", name: "Environmental Education and Sustainability" },
      { code: "314317", name: "Java Programming" },
      { code: "314318", name: "Data Communication and Computer Network" },
      { code: "314321", name: "Microprocessor Programming" },
      { code: "314004", name: "Python Programming" },
      { code: "314005", name: "UI/UX Design" },
    ],

    5: [
      { code: "315319", name: "Operating System" },
      { code: "315323", name: "Software Engineering" },
      { code: "315002", name: "Entrepreneurship Development & Startups" },
      { code: "312003", name: "Seminar & Project Initiation" },
      { code: "315004", name: "12-Week Industrial Internship" },
      { code: "315321", name: "Advance Computer Network" },
      { code: "315325", name: "Cloud Computing" },
      { code: "315326", name: "Data Analytics" },
    ],
  },

   EJ: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311305", name: "Basic Science (Physics & Chemistry)" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311008", name: "Engineering Graphics" },
      { code: "311007", name: "Engineering Workshop Practice" },
      { code: "311001", name: "Fundamental of ICT" },
      { code: "311003", name: "Yoga and Meditation" },
    ],

    2: [
      { code: "312002", name: "Professional Communication" },
      { code: "312003", name: "Social and Life Skills" },
      { code: "312008", name: "Electronics Workshop Practice" },
      { code: "312009", name: "Programming in C Language" },
      { code: "312301", name: "Applied Mathematics" },
      { code: "312314", name: "Basic Electronics" },
      { code: "312315", name: "Elements of Electrical Engineering" },
      { code: "312316", name: "Electronic Materials and Components" },
    ],

    3: [
      { code: "313303", name: "Digital Techniques" },
      { code: "313324", name: "Analog Electronics" },
      { code: "313325", name: "Circuits & Networks" },
      { code: "313326", name: "Principles of Electronic Communication" },
      { code: "313002", name: "Essence of Indian Constitution" },
      { code: "313011", name: "Basic Python Programming" },
      { code: "313012", name: "Electronics Measurements & Instrumentation" },
    ],

    4: [
      { code: "314301", name: "Environmental Education and Sustainability" },
      { code: "314326", name: "Digital Communication Systems" },
      { code: "314327", name: "Consumer Electronic Systems" },
      { code: "314328", name: "Microcontroller & Applications" },
      { code: "314363", name: "Basic Power Electronics" },
      { code: "314009", name: "Electronic Equipment Maintenance & Simulation" },
    ],

    5: [
      { code: "315338", name: "Embedded System" },
      { code: "315339", name: "Mobile & Wireless Communication" },
      { code: "315002", name: "Entrepreneurship Development & Startups" },
      { code: "315003", name: "Seminar and Project Initiation Course" },
      { code: "315004", name: "Internship (12 weeks)" },
      { code: "315340", name: "Advanced Power Electronics" },
      { code: "315341", name: "IoT Applications" },
      { code: "315342", name: "Microwave Engineering & Radar Systems" },
    ],
  },
   
   MCT: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311305", name: "Basic Science (Physics & Chemistry)" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311006", name: "Engineering Graphics" },
      { code: "311005", name: "Engineering Workshop Practice" },
      { code: "311001", name: "Fundamentals of ICT" },
      { code: "311003", name: "Yoga and Meditation" },
    ],

    2: [
      { code: "312002", name: "Professional Communication" },
      { code: "312003", name: "Social & Life Skills" },
      { code: "312301", name: "Applied Mathematics" },
      { code: "312308", name: "Applied Science" },
      { code: "312311", name: "Engineering Drawing" },
      { code: "312312", name: "Engineering Mechanics" },
      { code: "312313", name: "Manufacturing Technology" },
    ],

    3: [
      { code: "313308", name: "Strength of Materials" },
      { code: "313309", name: "Fluid Mechanics & Machinery" },
      { code: "313310", name: "Thermal Engineering" },
      { code: "313311", name: "Production Drawing" },
      { code: "312020", name: "Basic Electrical & Electronics Engineering" },
      { code: "313002", name: "Essence of Indian Constitution" },
      { code: "313006", name: "Computer Aided Drafting" },
      { code: "313007", name: "Fundamentals of Python Programming" },
    ],

    4: [
      { code: "314301", name: "Environmental Education & Sustainability" },
      { code: "313313", name: "Theory of Machines" },
      { code: "313316", name: "Metrology & Measurement" },
      { code: "313317", name: "Mechanical Engineering Materials" },
      { code: "314340", name: "Production Processes" },
      { code: "314014", name: "Basics of Mechatronics" },
      { code: "314018", name: "CNC Programming" },
    ],

    5: [
      { code: "315363", name: "Emerging Trends in Mechanical Engineering" },
      { code: "315371", name: "Power Engineering" },
      { code: "315372", name: "Automobile Engineering" },
      { code: "315003", name: "Seminar & Project Initiation Course" },
      { code: "315004", name: "Internship (12-weeks)" },
    ],
  },

  ME: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311305", name: "Basic Science(Physics & Chemistry)" },
      { code: "311001", name: "Fundamental of ICT" },
      { code: "311003", name: "Yoga and Meditation" },
      { code: "311005", name: "Engineering Workshop Practices" },
      { code: "311006", name: "Engineering Graphics" },
    ],

    2: [
      { code: "312301", name: "Applied Mathematics" },
      { code: "312308", name: "Applied Science (Physics & Chemistry" },
      { code: "312311", name: "Engineering Drawing" },
      { code: "312312", name: "Engineering Mechanics" },
      { code: "312313", name: "Manufacturing Technology" },
      { code: "312002", name: "Professional Communication" },
      { code: "312003", name: "Social and Life Skills" },
    ],

    3: [
      { code: "313308", name: "Strength of Materials" },
      { code: "313309", name: "Fluid Mechanics and Machinery" },
      { code: "313310", name: "Thermal Engineering" },
      { code: "313311", name: "Production Drawing" },
      { code: "312020", name: "Basic Electrical and Electronics" },
      { code: "313002", name: "Essence of Indian Constitution" },
      { code: "313006", name: "Computer Aided Drafting" },
      { code: "313007", name: "Fundamentals of Python Programming" },
    ],

    4: [
      { code: "314301", name: "Environmental Education and Sustainability" },
      { code: "313313", name: "Theory of Machines" },
      { code: "313316", name: "Metrology and Measurement" },
      { code: "313317", name: "Mechanical Engineering Materials" },
      { code: "314340", name: "Production Processes" },
      { code: "314014", name: "Entrepreneurship Development & Startups" },
      { code: "314017", name: "Basics of Mechatronics" },
      { code: "314018", name: "CNC Programming" },
    ],

    5: [
      { code: "315363", name: "Emerging Trends in Mechanical Engineering" },
      { code: "315371", name: "Power Engineering" },
      { code: "315372", name: "Automobile Engineering" },
      { code: "315003", name: "Seminar and Project Initiation Course" },
      { code: "315004", name: "Internship(12-weeks)" },
      { code: "315367", name: "Product Design and Development" },
      { code: "315373", name: "Heating Ventilation Air Conditioning" },
      { code: "315374", name: "Power Plant Engineering" },
    ],
  },

  AI: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311305", name: "Basic Science (Physics & Chemistry)" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311008", name: "Engineering Graphics" },
      { code: "311002", name: "Engineering Workshop Practice – Computer Group" },
      { code: "311001", name: "Fundamentals of ICT" },
      { code: "311003", name: "Yoga and Meditation" },
    ],

    2: [
      { code: "312301", name: "Applied Mathematics" },
      { code: "312302", name: "Basic Electrical & Electronics Engineering" },
      { code: "312303", name: "Programming in C" },
      { code: "312001", name: "Linux Basics" },
      { code: "312002", name: "Professional Communication" },
      { code: "312003", name: "Social and Life Skills" },
      { code: "312004", name: "Web Page Designing with HTML" },
    ],

    3: [
      { code: "313302", name: "Database Management System" },
      { code: "313303", name: "Digital Techniques " },
      { code: "313306", name: "Data Structure Using Python" },
      { code: "313307", name: "Statistical Modelling for Machine Learning (SML)" },
      { code: "313002", name: "Essence of Indian Constitution " },
      { code: "313004", name: "Data Storytelling & Visualization" },
      
    ],

    4: [
      { code: "314301", name: "Environmental Education & Sustainability " },
      { code: "314317", name: "Java Programming" },
      { code: "314318", name: "Data Communication & Computer Network" },
      { code: "314320", name: "Mathematics for Machine Learning‑I " },
      { code: "314321", name: "Microprocessor Programming" },
      { code: "314005", name: "UI/UX Design " },
    ],

    5: [
      { code: "315319", name: "Operating Systems" },
      { code: "315330", name: "AI & ML Algorithm " },
      { code: "315002", name: "Entrepreneurship Development & Startups" },
      { code: "315003", name: "Seminar & Project Initiation" },
      { code: "315004", name: "Industrial Internship – 12 Weeks" },
      { code: "315324", name: "Advanced Database Management" },
      { code: "315327", name: "Cloud Computing for Data Science" },
      { code: "315329", name: "Natural Language Processing" },
      
    ],
  },

  CE: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311305 ", name: "Basic Science (Physics & Chemistry)" },
      { code: "311006", name: "Engineering Graphics" },
      { code: "311010", name: "Civil Engineering Workshop" },
      { code: "311001", name: "Fundamentals of ICT" },
      { code: "311003", name: "Yoga and Meditation" },
    ],

    2: [
      { code: "312301", name: "Applied Mathematics " },
      { code: "312308", name: "Applied Science (ASC – Physics & Chemistry)" },
      { code: "312312", name: "Engineering Mechanics" },
      { code: "312338", name: "Building Material and Construction" },
      { code: "312339", name: "Surveying " },
      { code: "312002 ", name: "Professional Communication " },
      { code: "312003 ", name: "Social and Life Skills" },
      
    ],

    3: [
      { code: "313308", name: "Strength of Materials" },
      { code: "313321", name: "Advanced Surveying" },
      { code: "313322 ", name: "Concrete Technology" },
      { code: "313323", name: "Highway Engineering" },
      { code: "313002", name: "Essence of Indian Constitution " },
      { code: "313009 ", name: "Building Planning & Drawing with CAD" },
      { code: "313010", name: "Construction Management " },
    ],

    4: [
      { code: "314301 ", name: "Environmental Education & Sustainability" },
      { code: "314312", name: "Railway, Bridge & Tunnel Engineering" },
      { code: "314303", name: "Hydraulics" },
      { code: "314313 ", name: "Estimating, Costing & Valuation " },
      { code: "314314", name: "Water & Wastewater Engineering" },
      { code: "314315", name: "Geotechnical Engineering" },
    ],

    5: [
      { code: "315313", name: "Theory of Structure" },
      { code: "315314 ", name: "Water Resource Engineering" },
      { code: "315315", name: "Emerging Trends in Civil Engineering" },
      { code: "315002", name: "Entrepreneurship Development & Startups" },
      { code: "315003", name: "Seminar & Project Initiation Course" },
      { code: "315004", name: "Internship (12 Weeks)" },
      { code: "315316", name: "Energy Conservation & Green Building" },
      { code: "315317 ", name: "Precast & Prestressed Concrete Structures " },
      { code: "315318", name: "Road Traffic Engineering" },
    ],
  },

  IT: {
    1: [
      { code: "311302", name: "Basic Mathematics" },
      { code: "311303", name: "Communication Skills (English)" },
      { code: "311305", name: "Basic Science (Physics & Chemistry)" },
      { code: "311001", name: "Fundamentals of ICT " },
      { code: "311002", name: "Engineering Workshop Practice – Computer Group" },
      { code: "311003", name: "Yoga and Meditation " },
      { code: "311008", name: "Engineering Graphics" },
    ],

    2: [
      { code: "312301", name: "Applied Mathematics" },
      { code: "312302", name: "Basic Electrical & Electronics Engineering" },
      { code: "312303", name: "Programming in C " },
      { code: "312001", name: "Linux Basics" },
      { code: "312002", name: "Professional Communication" },
      { code: "312003", name: "Social and Life Skills" },
      { code: "312004", name: "Web Page Designing" },
    
    ],

    3: [
      { code: "313301", name: "Data Structure Using C" },
      { code: "313302", name: "Database Management System " },
      { code: "313304", name: "Object‑Oriented Programming using C++ " },
      { code: "313305", name: "Digital Techniques & Microprocessors" },
      { code: "313002", name: "Essence of Indian Constitution" },
      { code: "313303", name: "Applied Multimedia Techniques (AMT)" },
     
    ],

    4: [
      { code: "314301", name: "Environmental Education & Sustainability" },
      { code: "314317", name: "Java Programming " },
      { code: "314318", name: "Data Communication & Computer Network" },
      { code: "314319", name: "Information Security " },
      { code: "314004", name: "Python Programming" },
      { code: "314006", name: "Internet of Things (IoT) " },
    ],

    5: [
      { code: "315319", name: "Operating Systems" },
      { code: "315332", name: "Software Engineering & Testing" },
      { code: "315002", name: "Entrepreneurship Development & Startups" },
      { code: "315003", name: "Seminar & Project Initiation Course" },
      { code: "315004", name: "12‑Week Industrial Internship" },
      { code: "315324", name: "Advanced Database Management " },
      { code: "315321", name: "Advance Computer Network" },
      { code: "315326", name: "Data Analytics" },
    ],
  },
};

const SubjectList = () => {
  const { goal, semNumber } = useParams();
  const navigate = useNavigate();
  const subjects = subjectsData[goal]?.[semNumber] || [];

  const handleSubjectClick = (subjectCode) => {
    navigate(`/goal-selection/${goal}/semester/${semNumber}/subject/${subjectCode}`);
  };

  return (
    <div className="subject-list-wrapper">
      <h2 className="text-center mb-4">
        {goal} - Semester {semNumber} Subjects
      </h2>

      {subjects.length > 0 ? (
        <div className="subject-grid">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className="subject-card clickable"
              onClick={() => handleSubjectClick(subject.code)}
            >
              <strong>{subject.code}</strong> - {subject.name}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center">No subjects found for this semester.</p>
      )}
    </div>
  );
};

export default SubjectList;
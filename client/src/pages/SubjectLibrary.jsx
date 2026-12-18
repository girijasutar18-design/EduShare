
import { Link, useNavigate, useParams } from "react-router-dom";

const courseSubjects = {
  "bsc-computer-science": [
    ["Programming in C", "Digital Electronics", "Discrete Mathematics", "Computer Fundamentals", "Communication Skills", "Environmental Studies"],
    ["Data Structures", "Object-Oriented Programming", "Database Management Systems", "Computer Organization", "Web Technologies", "Mathematics"],
    ["Operating Systems", "Computer Networks", "Java Programming", "Software Engineering", "Python Programming", "Statistics"],
    ["Design and Analysis of Algorithms", "Theory of Computation", "Software Testing", "Web Development", "Microprocessors", "Cyber Security"],
    ["Artificial Intelligence", "Machine Learning", "Cloud Computing", "Mobile Application Development", "Data Analytics", "Elective Subject"],
    ["Project Work", "Advanced Web Development", "Information Security", "Emerging Technologies", "Practical Training", "Elective Subject"]
  ],

  "bsc-information-technology": [
    ["Programming in C", "Digital Electronics", "Mathematics", "Computer Fundamentals", "Communication Skills", "Environmental Studies"],
    ["Data Structures", "Database Management Systems", "Web Programming", "Computer Organization", "Object-Oriented Programming", "Statistics"],
    ["Operating Systems", "Computer Networks", "Java Programming", "Software Engineering", "Python Programming", "Data Communication"],
    ["Information Security", "Cloud Computing", "Software Testing", "Advanced Database Systems", "Web Application Development", "Internet Technologies"],
    ["Artificial Intelligence", "Mobile Computing", "Data Analytics", "Cyber Security", "Internet of Things", "Elective Subject"],
    ["IT Project", "Advanced Web Technologies", "Network Security", "Emerging Technologies", "Practical Training", "Elective Subject"]
  ],

  "bsc-physics": [
    ["Mechanics", "Properties of Matter", "Mathematical Physics", "Electricity and Magnetism", "Physics Practical"],
    ["Thermal Physics", "Waves and Oscillations", "Optics", "Electronics", "Physics Practical"],
    ["Quantum Mechanics", "Electromagnetic Theory", "Statistical Physics", "Digital Electronics", "Physics Practical"],
    ["Atomic Physics", "Nuclear Physics", "Solid State Physics", "Computational Physics", "Physics Practical"],
    ["Condensed Matter Physics", "Classical Mechanics", "Spectroscopy", "Electronics Applications", "Elective Subject"],
    ["Project Work", "Advanced Physics", "Applied Physics", "Research Methods", "Practical Training"]
  ],

  "bsc-chemistry": [
    ["Atomic Structure", "Chemical Bonding", "States of Matter", "Basic Organic Chemistry", "Chemistry Practical"],
    ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Chemical Thermodynamics", "Chemistry Practical"],
    ["Reaction Mechanisms", "Coordination Chemistry", "Electrochemistry", "Chemical Kinetics", "Chemistry Practical"],
    ["Spectroscopy", "Analytical Chemistry", "Quantum Chemistry", "Environmental Chemistry", "Chemistry Practical"],
    ["Polymer Chemistry", "Industrial Chemistry", "Medicinal Chemistry", "Advanced Organic Chemistry", "Elective Subject"],
    ["Project Work", "Applied Chemistry", "Research Methods", "Instrumental Analysis", "Practical Training"]
  ],

  "bsc-mathematics": [
    ["Calculus", "Algebra", "Trigonometry", "Analytical Geometry", "Mathematical Practical"],
    ["Differential Equations", "Linear Algebra", "Real Analysis", "Number Theory", "Mathematical Practical"],
    ["Abstract Algebra", "Complex Analysis", "Vector Calculus", "Numerical Methods", "Mathematical Practical"],
    ["Topology", "Probability Theory", "Mathematical Statistics", "Operations Research", "Mathematical Practical"],
    ["Linear Programming", "Graph Theory", "Differential Geometry", "Advanced Calculus", "Elective Subject"],
    ["Project Work", "Applied Mathematics", "Mathematical Modelling", "Research Methods", "Practical Training"]
  ],

  "bsc-biotechnology": [
    ["Cell Biology", "Biomolecules", "Basic Microbiology", "Biochemistry", "Biotechnology Practical"],
    ["Genetics", "Molecular Biology", "Immunology", "Microbial Biotechnology", "Biotechnology Practical"],
    ["Genetic Engineering", "Enzyme Technology", "Plant Biotechnology", "Animal Biotechnology", "Biotechnology Practical"],
    ["Bioinformatics", "Bioprocess Technology", "Medical Biotechnology", "Industrial Biotechnology", "Biotechnology Practical"],
    ["Genomics", "Proteomics", "Environmental Biotechnology", "Research Methodology", "Elective Subject"],
    ["Project Work", "Applied Biotechnology", "Advanced Molecular Biology", "Research Methods", "Practical Training"]
  ],

  "bcom": [
    ["Financial Accounting", "Business Economics", "Business Communication", "Business Mathematics", "Environmental Studies"],
    ["Corporate Accounting", "Business Law", "Business Statistics", "Principles of Management", "Economics"],
    ["Cost Accounting", "Income Tax", "Company Law", "Marketing Management", "Banking"],
    ["Management Accounting", "Auditing", "Financial Management", "Human Resource Management", "Entrepreneurship"],
    ["GST", "Investment Management", "International Business", "Business Research Methods", "Elective Subject"],
    ["Project Work", "Advanced Accounting", "Business Strategy", "Financial Analysis", "Practical Training"]
  ],

  "bcom-accounting": [
    ["Financial Accounting", "Business Economics", "Business Mathematics", "Business Communication", "Environmental Studies"],
    ["Corporate Accounting", "Cost Accounting", "Business Law", "Business Statistics", "Management Principles"],
    ["Advanced Accounting", "Income Tax", "Auditing", "Financial Management", "Company Law"],
    ["Management Accounting", "GST", "Financial Reporting", "Investment Management", "Business Research"],
    ["International Accounting", "Corporate Finance", "Tax Planning", "Financial Analysis", "Elective Subject"],
    ["Project Work", "Advanced Auditing", "Strategic Financial Management", "Practical Training", "Elective Subject"]
  ],

  "bcom-banking": [
    ["Principles of Banking", "Financial Accounting", "Business Economics", "Business Communication", "Business Mathematics"],
    ["Banking Operations", "Business Law", "Financial Markets", "Banking Statistics", "Corporate Accounting"],
    ["Banking Regulations", "Insurance Principles", "Retail Banking", "Financial Management", "Income Tax"],
    ["Risk Management", "Investment Banking", "Credit Management", "Auditing", "Electronic Banking"],
    ["International Banking", "Financial Services", "Treasury Management", "Banking Technology", "Elective Subject"],
    ["Project Work", "Advanced Banking", "Financial Analysis", "Practical Training", "Elective Subject"]
  ],

  "bcom-financial-markets": [
    ["Introduction to Financial Markets", "Financial Accounting", "Business Economics", "Business Mathematics", "Business Communication"],
    ["Capital Markets", "Debt Markets", "Financial Statistics", "Corporate Accounting", "Business Law"],
    ["Equity Markets", "Mutual Funds", "Derivatives", "Financial Management", "Securities Regulation"],
    ["Investment Analysis", "Portfolio Management", "Risk Management", "Commodity Markets", "Financial Services"],
    ["International Finance", "Financial Modelling", "Wealth Management", "Research Methods", "Elective Subject"],
    ["Project Work", "Advanced Portfolio Management", "Market Analysis", "Practical Training", "Elective Subject"]
  ],

  "ba-english": [
    ["Introduction to Literature", "Poetry", "English Grammar", "Communication Skills", "Indian Writing in English"],
    ["British Literature", "Drama", "Literary Forms", "Creative Writing", "Language Studies"],
    ["American Literature", "Literary Criticism", "Fiction", "Indian Literature", "Linguistics"],
    ["Postcolonial Literature", "Modern Poetry", "Literary Theory", "World Literature", "Research Methods"],
    ["Contemporary Literature", "Comparative Literature", "Cultural Studies", "Translation Studies", "Elective Subject"],
    ["Project Work", "Advanced Literary Studies", "Research Writing", "Practical Training", "Elective Subject"]
  ],

  "ba-psychology": [
    ["Introduction to Psychology", "Biological Psychology", "Social Psychology", "Developmental Psychology", "Research Methods"],
    ["Cognitive Psychology", "Personality Psychology", "Abnormal Psychology", "Psychological Statistics", "Practical Psychology"],
    ["Child Psychology", "Counselling Psychology", "Experimental Psychology", "Psychological Assessment", "Practical Psychology"],
    ["Clinical Psychology", "Organizational Psychology", "Health Psychology", "Psychotherapy", "Research Methods"],
    ["Educational Psychology", "Positive Psychology", "Community Psychology", "Psychological Testing", "Elective Subject"],
    ["Project Work", "Applied Psychology", "Research Project", "Practical Training", "Elective Subject"]
  ],

  "ba-history": [
    ["Ancient Indian History", "World History", "Historical Methods", "Early Civilizations", "Political History"],
    ["Medieval Indian History", "European History", "Indian Culture", "Historical Sources", "Social History"],
    ["Modern Indian History", "Modern World History", "National Movement", "Economic History", "Research Methods"],
    ["Contemporary World History", "History of Maharashtra", "Cultural Heritage", "Historical Research", "Political Developments"],
    ["International History", "Historical Archaeology", "Public History", "Heritage Studies", "Elective Subject"],
    ["Project Work", "Advanced Historical Studies", "Research Writing", "Practical Training", "Elective Subject"]
  ],

  "ba-economics": [
    ["Microeconomics", "Macroeconomics", "Basic Mathematics", "Indian Economy", "Economic History"],
    ["Intermediate Microeconomics", "Intermediate Macroeconomics", "Statistics for Economics", "Public Finance", "Development Economics"],
    ["International Economics", "Monetary Economics", "Econometrics", "Indian Economic Policy", "Research Methods"],
    ["Environmental Economics", "Financial Economics", "Labour Economics", "Economics of Growth", "Economic Data Analysis"],
    ["Public Economics", "Agricultural Economics", "Game Theory", "Applied Econometrics", "Elective Subject"],
    ["Project Work", "Economic Research", "Policy Analysis", "Practical Training", "Elective Subject"]
  ],

  "ba-political-science": [
    ["Introduction to Political Science", "Political Theory", "Indian Government", "Constitution of India", "Political Ideas"],
    ["Western Political Thought", "Comparative Politics", "Public Administration", "International Relations", "Political Institutions"],
    ["Indian Political Thought", "Political Sociology", "Public Policy", "Human Rights", "Research Methods"],
    ["International Politics", "Indian Foreign Policy", "Political Ideologies", "Governance", "Political Analysis"],
    ["Global Politics", "Democracy Studies", "Conflict Studies", "Public Administration", "Elective Subject"],
    ["Project Work", "Political Research", "Policy Studies", "Practical Training", "Elective Subject"]
  ],

  "ba-sociology": [
    ["Introduction to Sociology", "Society and Culture", "Social Institutions", "Sociological Thinkers", "Social Change"],
    ["Classical Sociological Theory", "Indian Society", "Social Stratification", "Research Methods", "Social Problems"],
    ["Gender Studies", "Rural Sociology", "Urban Sociology", "Sociological Statistics", "Social Movements"],
    ["Sociology of Education", "Political Sociology", "Economic Sociology", "Social Research", "Development Studies"],
    ["Globalization and Society", "Environmental Sociology", "Medical Sociology", "Social Policy", "Elective Subject"],
    ["Project Work", "Applied Sociology", "Research Writing", "Practical Training", "Elective Subject"]
  ],

  "btech-computer-science": [
    ["Engineering Mathematics I", "Programming in C", "Engineering Physics", "Basic Electrical Engineering", "Engineering Graphics"],
    ["Engineering Mathematics II", "Data Structures", "Object-Oriented Programming", "Digital Logic Design", "Discrete Mathematics"],
    ["Database Management Systems", "Operating Systems", "Computer Organization", "Computer Networks", "Design and Analysis of Algorithms"],
    ["Software Engineering", "Theory of Computation", "Web Technologies", "Microprocessors", "Probability and Statistics"],
    ["Artificial Intelligence", "Machine Learning", "Compiler Design", "Cloud Computing", "Elective Subject"],
    ["Cyber Security", "Distributed Systems", "Mobile Computing", "Project Work", "Elective Subject"],
    ["Deep Learning", "Data Analytics", "Internet of Things", "Major Project", "Professional Elective"],
    ["Internship", "Major Project", "Emerging Technologies", "Professional Ethics", "Technical Seminar"]
  ],

  "btech-information-technology": [
    ["Engineering Mathematics I", "Programming in C", "Engineering Physics", "Basic Electronics", "Engineering Graphics"],
    ["Engineering Mathematics II", "Data Structures", "Object-Oriented Programming", "Digital Logic", "Computer Fundamentals"],
    ["Database Management Systems", "Operating Systems", "Computer Networks", "Software Engineering", "Algorithms"],
    ["Web Technologies", "Information Security", "Computer Architecture", "Java Programming", "Probability and Statistics"],
    ["Cloud Computing", "Artificial Intelligence", "Mobile Computing", "Data Mining", "Elective Subject"],
    ["Cyber Security", "Distributed Systems", "Internet of Things", "Project Work", "Elective Subject"],
    ["Big Data Analytics", "Machine Learning", "Network Management", "Major Project", "Professional Elective"],
    ["Internship", "Major Project", "Emerging Technologies", "Professional Ethics", "Technical Seminar"]
  ],

  "be-electronics": [
    ["Engineering Mathematics I", "Engineering Physics", "Basic Electronics", "Electrical Engineering", "Engineering Graphics"],
    ["Engineering Mathematics II", "Circuit Theory", "Electronic Devices", "Digital Logic Design", "Programming"],
    ["Analog Electronics", "Signals and Systems", "Network Analysis", "Microprocessors", "Electromagnetic Fields"],
    ["Control Systems", "Communication Systems", "Microcontrollers", "Electronic Measurements", "Power Electronics"],
    ["VLSI Design", "Digital Signal Processing", "Embedded Systems", "Wireless Communication", "Elective Subject"],
    ["Antenna Engineering", "Optical Communication", "IoT Systems", "Project Work", "Elective Subject"],
    ["Advanced VLSI", "Robotics", "Embedded System Design", "Major Project", "Professional Elective"],
    ["Internship", "Major Project", "Emerging Electronics", "Professional Ethics", "Technical Seminar"]
  ],

  "be-mechanical": [
    ["Engineering Mathematics I", "Engineering Physics", "Engineering Mechanics", "Engineering Graphics", "Basic Electrical Engineering"],
    ["Engineering Mathematics II", "Thermodynamics", "Material Science", "Manufacturing Processes", "Engineering Drawing"],
    ["Fluid Mechanics", "Strength of Materials", "Machine Drawing", "Theory of Machines", "Thermal Engineering"],
    ["Machine Design", "Heat Transfer", "Metrology", "Manufacturing Technology", "Industrial Engineering"],
    ["Automobile Engineering", "Robotics", "CAD/CAM", "Refrigeration and Air Conditioning", "Elective Subject"],
    ["Finite Element Analysis", "Mechatronics", "Production Planning", "Project Work", "Elective Subject"],
    ["Advanced Manufacturing", "Computational Fluid Dynamics", "Major Project", "Professional Elective"],
    ["Internship", "Major Project", "Emerging Technologies", "Professional Ethics", "Technical Seminar"]
  ],

  "be-civil": [
    ["Engineering Mathematics I", "Engineering Physics", "Engineering Mechanics", "Building Materials", "Engineering Graphics"],
    ["Engineering Mathematics II", "Surveying", "Strength of Materials", "Building Construction", "Fluid Mechanics"],
    ["Structural Analysis", "Geotechnical Engineering", "Concrete Technology", "Hydraulics", "Transportation Engineering"],
    ["Design of Concrete Structures", "Environmental Engineering", "Steel Structures", "Water Resources", "Construction Management"],
    ["Foundation Engineering", "Urban Planning", "Advanced Structural Design", "Quantity Surveying", "Elective Subject"],
    ["Earthquake Engineering", "Green Buildings", "Project Work", "Infrastructure Planning", "Elective Subject"],
    ["Advanced Construction", "Remote Sensing", "Major Project", "Professional Elective"],
    ["Internship", "Major Project", "Sustainable Infrastructure", "Professional Ethics", "Technical Seminar"]
  ],

  "bba": [
    ["Principles of Management", "Business Communication", "Business Economics", "Financial Accounting", "Business Mathematics"],
    ["Marketing Management", "Human Resource Management", "Business Statistics", "Organizational Behaviour", "Business Law"],
    ["Financial Management", "Operations Management", "Consumer Behaviour", "Management Accounting", "Business Research"],
    ["Strategic Management", "Entrepreneurship", "Business Analytics", "International Business", "Project Management"],
    ["Digital Marketing", "Supply Chain Management", "Leadership Studies", "Corporate Governance", "Elective Subject"],
    ["Project Work", "Business Strategy", "Management Information Systems", "Internship", "Elective Subject"]
  ],

  "bms": [
    ["Introduction to Management", "Business Communication", "Financial Accounting", "Business Economics", "Business Mathematics"],
    ["Marketing Management", "Organizational Behaviour", "Business Statistics", "Human Resource Management", "Business Law"],
    ["Financial Management", "Operations Management", "Management Accounting", "Consumer Behaviour", "Research Methods"],
    ["Strategic Management", "International Business", "Entrepreneurship", "Business Analytics", "Project Management"],
    ["Corporate Governance", "Digital Business", "Supply Chain Management", "Leadership", "Elective Subject"],
    ["Project Work", "Business Research", "Advanced Management", "Internship", "Elective Subject"]
  ],

  "hotel-management": [
    ["Food Production", "Food and Beverage Service", "Front Office Operations", "Housekeeping", "Hospitality Communication"],
    ["Advanced Food Production", "Restaurant Management", "Accommodation Operations", "Hospitality Accounting", "Food Safety"],
    ["Hotel Operations", "Bakery and Confectionery", "Event Management", "Hospitality Marketing", "Customer Service"],
    ["Hospitality Law", "Revenue Management", "Travel and Tourism", "Hotel Administration", "Research Methods"],
    ["Resort Management", "International Hospitality", "Hospitality Entrepreneurship", "Quality Management", "Elective Subject"],
    ["Project Work", "Hotel Internship", "Advanced Hospitality Management", "Practical Training", "Elective Subject"]
  ],

  "bba-finance": [
    ["Financial Accounting", "Business Economics", "Business Mathematics", "Principles of Management", "Business Communication"],
    ["Corporate Finance", "Cost Accounting", "Financial Markets", "Business Statistics", "Business Law"],
    ["Investment Management", "Financial Management", "Banking and Insurance", "Taxation", "Research Methods"],
    ["Portfolio Management", "Risk Management", "International Finance", "Financial Modelling", "Corporate Accounting"],
    ["Financial Analysis", "Wealth Management", "Derivatives", "FinTech", "Elective Subject"],
    ["Project Work", "Advanced Corporate Finance", "Financial Research", "Internship", "Elective Subject"]
  ],

  "mbbs": [
    ["Anatomy", "Physiology", "Biochemistry"],
    ["Anatomy", "Physiology", "Biochemistry"],
    ["Pathology", "Pharmacology", "Microbiology"],
    ["Pathology", "Pharmacology", "Forensic Medicine"],
    ["Community Medicine", "Ophthalmology", "Otorhinolaryngology"],
    ["General Medicine", "General Surgery", "Obstetrics and Gynaecology"],
    ["Paediatrics", "Orthopaedics", "Dermatology"],
    ["Psychiatry", "Anaesthesiology", "Radiology"],
    ["Clinical Rotations", "Medicine", "Surgery"],
    ["Internship", "Clinical Training", "Community Health"]
  ],

  "bsc-nursing": [
    ["Anatomy and Physiology", "Nutrition", "Nursing Foundations", "Psychology", "Microbiology"],
    ["Medical-Surgical Nursing", "Pharmacology", "Pathology", "Sociology", "Community Health Nursing"],
    ["Child Health Nursing", "Mental Health Nursing", "Medical-Surgical Nursing", "Nursing Research", "Clinical Practice"],
    ["Midwifery", "Community Health Nursing", "Nursing Management", "Clinical Practice", "Internship"]
  ],

  "physiotherapy": [
    ["Anatomy", "Physiology", "Biochemistry", "Psychology", "Fundamentals of Physiotherapy"],
    ["Pathology", "Microbiology", "Biomechanics", "Exercise Therapy", "Electrotherapy"],
    ["General Medicine", "General Surgery", "Orthopaedics", "Clinical Physiotherapy", "Research Methods"],
    ["Neurology", "Cardiopulmonary Physiotherapy", "Musculoskeletal Physiotherapy", "Community Rehabilitation", "Clinical Practice"],
    ["Advanced Physiotherapy", "Rehabilitation", "Clinical Practice", "Project Work", "Internship"],
    ["Clinical Internship", "Patient Rehabilitation", "Professional Practice", "Research Project"]
  ],

  "bpharm": [
    ["Human Anatomy and Physiology", "Pharmaceutical Analysis", "Pharmaceutics", "Pharmaceutical Inorganic Chemistry", "Communication Skills"],
    ["Pathophysiology", "Pharmaceutical Organic Chemistry", "Physical Pharmaceutics", "Pharmacognosy", "Biochemistry"],
    ["Pharmaceutical Microbiology", "Pharmaceutical Engineering", "Medicinal Chemistry", "Pharmacology", "Pharmacognosy"],
    ["Pharmacology", "Medicinal Chemistry", "Pharmacognosy", "Pharmaceutical Jurisprudence", "Pharmaceutical Technology"],
    ["Industrial Pharmacy", "Pharmaceutical Biotechnology", "Quality Assurance", "Pharmacology", "Elective Subject"],
    ["Medicinal Chemistry", "Pharmaceutical Analysis", "Pharmacy Practice", "Project Work", "Elective Subject"],
    ["Instrumental Methods", "Novel Drug Delivery", "Pharmacy Practice", "Research Methods", "Elective Subject"],
    ["Biostatistics", "Social and Preventive Pharmacy", "Pharma Marketing", "Project Work", "Practical Training"]
  ],

  "bsc-mlt": [
    ["Human Anatomy", "Human Physiology", "Biochemistry", "Clinical Pathology", "Medical Laboratory Basics"],
    ["Haematology", "Clinical Biochemistry", "Microbiology", "Immunology", "Laboratory Techniques"],
    ["Histopathology", "Blood Banking", "Clinical Microbiology", "Parasitology", "Diagnostic Techniques"],
    ["Advanced Haematology", "Clinical Research", "Laboratory Management", "Quality Control", "Clinical Training"],
    ["Molecular Diagnostics", "Advanced Biochemistry", "Medical Biotechnology", "Project Work", "Internship"],
    ["Clinical Internship", "Laboratory Practice", "Research Project", "Professional Practice"]
  ],

  "bsc-radiology": [
    ["Human Anatomy", "Human Physiology", "Radiation Physics", "Basic Radiographic Techniques", "Patient Care"],
    ["Radiographic Positioning", "Radiation Protection", "Imaging Equipment", "Medical Terminology", "Radiology Practical"],
    ["CT Imaging", "MRI Fundamentals", "Ultrasound Imaging", "Radiographic Pathology", "Clinical Practice"],
    ["Advanced Imaging", "Nuclear Medicine", "Image Processing", "Quality Assurance", "Clinical Internship"],
    ["Interventional Radiology", "Advanced MRI", "Research Methods", "Project Work", "Internship"],
    ["Clinical Internship", "Advanced Radiography", "Professional Practice", "Research Project"]
  ]
};

function SubjectLibrary() {
  const { courseId, semesterId } = useParams();
  const navigate = useNavigate();

  const subjects = courseSubjects[courseId]?.[Number(semesterId) - 1] || [];

  return (
    <div className="academic-hub-page">
      <div className="academic-hub-content">

        <Link
          to="/academic-hub"
          className="back-link"
        >
          ← Back to Academic Hub
        </Link>

        <div className="stream-heading">
          <p className="section-label">YOUR ACADEMIC JOURNEY</p>

          <h1>Semester {semesterId}</h1>

          <p>
            Explore your subjects, understand important concepts
            and continue your learning journey with EduShare.
          </p>
        </div>

        {subjects.length > 0 ? (
          <div className="academic-stream-grid">
            {subjects.map((subject, index) => (
              <div className="academic-stream-card" key={index}>
                <span className="stream-icon">📚</span>

                <h2>{subject}</h2>

                <p>
                  Explore learning materials, unit-wise topics,
                  practice activities and revision resources.
                </p>

                <button
                  className="stream-explore-btn"
                  onClick={() =>
                    navigate(
                      `/academic-hub/${courseId}/semester/${semesterId}/subject/${encodeURIComponent(subject)}`
                    )
                  }
                >
                  Explore Subject →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="academic-stream-card">
            <h2>Subjects not available yet</h2>
            <p>
              Subject information for this course and semester
              will be added soon.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default SubjectLibrary;

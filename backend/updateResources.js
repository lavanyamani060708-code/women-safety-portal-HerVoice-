
require("dotenv").config();

const connectDB = require("./config/db");
const Resource = require("./models/Resource");

const resources = [
  {
    title: "Women's Rights Awareness",
    category: "Rights",
    description: "Learn about women's fundamental rights, equality, dignity, education and protection under Indian law.",
    contactNumber: "",
    websiteLink: "https://www.ncw.gov.in/"
  },
  {
    title: "Domestic Violence and Women's Legal Rights",
    category: "Rights",
    description: "Understand domestic violence and the legal protections available under the Protection of Women from Domestic Violence Act, 2005.",
    contactNumber: "",
    websiteLink: "https://www.indiacode.nic.in/"
  },
  {
    title: "One Stop Centre Scheme",
    category: "Scheme",
    description: "One Stop Centres provide women affected by violence with medical assistance, legal support, counselling, police assistance and temporary shelter.",
    contactNumber: "",
    websiteLink: "https://missionshakti.wcd.gov.in/"
  },
  {
    title: "Beti Bachao Beti Padhao Scheme",
    category: "Scheme",
    description: "A Government of India initiative that promotes the protection, education and empowerment of the girl child.",
    contactNumber: "",
    websiteLink: "https://www.wcd.gov.in/"
  },
  {
    title: "Women Helpline - 181",
    category: "Helpline",
    description: "A support service offering assistance and connecting women with appropriate support services.",
    contactNumber: "181",
    websiteLink: "https://www.wcd.gov.in/"
  },
  {
    title: "Emergency Helpline - 112",
    category: "Helpline",
    description: "Call 112 for emergency assistance from police and other emergency response services in India.",
    contactNumber: "112",
    websiteLink: "https://112.gov.in/"
  },
  {
    title: "National Commission for Women",
    category: "Organization",
    description: "The National Commission for Women works to protect women's rights and address complaints related to women's issues.",
    contactNumber: "",
    websiteLink: "https://www.ncw.gov.in/"
  },
  {
    title: "National Legal Services Authority",
    category: "Organization",
    description: "NALSA provides access to free legal services and legal assistance to eligible people who need support.",
    contactNumber: "15100",
    websiteLink: "https://nalsa.gov.in/"
  }
];

async function updateResources() {
  try {
    await connectDB();

    // Remove old sample records from this project database
    await Resource.deleteMany({});

    // Insert 8 fresh resources
    await Resource.insertMany(resources);

    console.log("8 Resources Added Successfully!");
    console.log("2 resources in each category.");

    process.exit(0);
  } catch (error) {
    console.error("Resource insertion failed:", error.message);
    process.exit(1);
  }
}

updateResources();

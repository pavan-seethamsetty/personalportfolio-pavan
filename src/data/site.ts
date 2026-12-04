import photoAsset from "@/assets/profile-photo.png.asset.json";

export const site = {
  name: "Pavan Kumar Seethamsetty",
  tagline: "Enterprise HR Systems Consultant → Data & AI Professional",
  // One-line value proposition shown in the hero, framing the whole portfolio
  valueProposition:
    "I help HR and enterprise systems teams adopt AI they can trust, combining 10 years inside SAP SuccessFactors with hands-on work building, testing and explaining AI.",
  linkedin: "https://www.linkedin.com/in/pavan-seethamsetty",
  email: "pks15051990@gmail.com",
  // To show a "Download CV" button: upload your resume as public/files/resume.pdf,
  // then change this to `${import.meta.env.BASE_URL}files/resume.pdf`
  resumeUrl: "",
  // Profile photo shown in the hero (leave empty for initials)
  photo: photoAsset.url,
};

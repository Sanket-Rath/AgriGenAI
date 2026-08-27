import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 sm:py-16">
      <section className="text-center mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">
          Welcome to AgriGenAI
        </h1>
        <p
          className="text-xl sm:text-2xl md:text-3xl font-medium"
          style={{ color: "#4B7F1A" }}
        >
          Your Personal Agriculture Advisory System
        </p>
      </section>

      <section className="flex flex-col md:flex-row gap-6 justify-center items-stretch w-full max-w-5xl">
        <FeatureCard
          title="Project Details"
          description="Check out the project details such as Problem Statement, Aim of the Project and methodology here"
          buttonText="See it Here"
          to="/project-details"
        />
        <FeatureCard
          title="Our Models"
          description="We have implemented models such as Auto Encoders, Variational AE etc."
          buttonText="Check it Out"
          to="/models"
        />
        <FeatureCard
          title="Analysis of Models"
          description="All the Metrics of our models are available here"
          buttonText="Details"
          to="/analysis"
        />
      </section>
    </main>
  );
}

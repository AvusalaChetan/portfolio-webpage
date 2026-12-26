import Navbar from "../../components/Navbar";
import ProfileCard from "../../components/main/ProfileCard";
import TabContent from "../../components/main/TabContent";

const MainLayout = () => {
  return (
    <main className="layout m-auto w-full max-w-7xl md:w-[92%] lg:w-[86%] xl:w-[80%]">
      <aside className="sidebar min-w-0 border-b border-(--border) lg:border-b-0">
        <ProfileCard />
      </aside>

      <section className="flex min-w-0 flex-col">
        <div className="tabs">
          <Navbar />
        </div>
        <TabContent />
      </section>
    </main>
  );
};

export default MainLayout;

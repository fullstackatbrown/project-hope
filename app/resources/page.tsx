"use client";

import { useMemo, useState } from "react";
import { CiFilter } from "react-icons/ci";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { resources, type Resource } from "./resources-content";

const categoryFilters = ["All", "Policy Guide", "News", "Blogs", "Volunteering"];
const pageSize = 9;

export function ResourceCard({ resource }: { resource: Resource }) {
  let bgColor = "";
  switch(resource.type) {
    case "News":
      bgColor = "#ed5a24";
      break;
    case "Blog":
      bgColor = "#721f00";
      break;
    case "Policy Guide":
      bgColor = "#eca86d";
      break;
    default:
      bgColor = "#2d50aa";
      break;
  }

  return (
    <article
      className="flex aspect-square flex-col overflow-hidden p-7 max-[600px]:aspect-auto max-[600px]:min-h-[280px]"
      style={{ backgroundColor: bgColor }}
    >
      <p className="mb-5 text-white">
        {resource.type}
      </p>
      <h2 className="mb-2.5 text-[28px] text-white">{resource.title}</h2>
      <time className="mb-[18px] text-sm text-white">{resource.releaseDate}</time>
      <p className="m-0 overflow-hidden text-white">{resource.description}</p>
    </article>
  );
}

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const years = useMemo(
    () =>
      Array.from(
        new Set(
          resources
            .map((resource) => resource.releaseDate.match(/\b\d{4}\b/)?.[0])
            .filter((year): year is string => Boolean(year)),
        ),
      ).sort((a, b) => Number(b) - Number(a)),
    [],
  );

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "All" ||
        resource.type.toLowerCase() ===
          (activeCategory === "Blogs" ? "blog" : activeCategory.toLowerCase());
      const matchesYear =
        selectedYear === "All" || resource.releaseDate.includes(selectedYear);
      const matchesSearch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.type.toLowerCase().includes(query);

      return matchesCategory && matchesYear && matchesSearch;
    });
  }, [activeCategory, searchQuery, selectedYear]);

  function resetVisibleCount() {
    setVisibleCount(pageSize);
  }

  return (
    <div className="min-h-screen bg-white">
      <Header currentPath="/resources" />
      <main className="mx-auto w-full max-w-[1440px] px-[84px] pb-[100px] pt-16 max-[900px]:px-6 max-[900px]:pb-20 max-[900px]:pt-12">
        <div className="mb-14 flex items-center gap-20 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-6">
          <h1 className="text-5xl">
            Resources
          </h1>
          <div className="max-w-[680px] text-base leading-[1.45] [&>p]:my-1">
            <p>what kind of resources are we offering, what you can read about, etc.</p>
            <p>what kind of resources are we offering, what you can read about, etc.</p>
            <p>what kind of resources are we offering, what you can read about, etc.</p>
          </div>
        </div>

        <section
          className="mb-[34px] flex items-center gap-2 border-y border-[#00164f] py-3 max-[900px]:flex-wrap max-[900px]:items-start"
          aria-label="Resource filters"
        >
          <span className="mr-1.5 whitespace-nowrap">Filter by</span>
          <CiFilter className="text-xl" aria-hidden="true" />
          <div className="flex flex-wrap gap-8 pl-8">
            {categoryFilters.map((category) => (
              <button
                key={category}
                type="button"
                className={`cursor-pointer border-0 bg-transparent px-2 py-2 ${
                  activeCategory === category
                    ? "font-bold text-[#00164f] underline underline-offset-4"
                    : "text-[#00164f] hover:underline hover:underline-offset-4"
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  resetVisibleCount();
                }}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="ml-auto max-[900px]:ml-0">
            <span className="sr-only">Year</span>
            <select
              className="h-[42px] min-w-24 border-0 bg-transparent px-2 text-[#00164f]"
              value={selectedYear}
              onChange={(event) => {
                setSelectedYear(event.target.value);
                resetVisibleCount();
              }}
            >
              <option value="All">Year</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
          <label className="ml-0 max-[600px]:w-full">
            <span className="sr-only">Search resources</span>
            <input
              className="h-[42px] w-[180px] rounded border border-[#00164f] bg-white px-3 text-[#00164f] max-[600px]:w-full"
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                resetVisibleCount();
              }}
            />
          </label>
          <span className="whitespace-nowrap text-sm text-[#00164f]" aria-live="polite">
            {filteredResources.length}{" "}
            {filteredResources.length === 1 ? "result" : "results"}
          </span>
        </section>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
            {filteredResources.slice(0, visibleCount).map((resource, index) => (
              <ResourceCard key={`${resource.title}-${index}`} resource={resource} />
            ))}
          </div>
        ) : (
          <p className="border border-[#dfe3f1] px-6 py-12 text-center">
            No resources match your filters.
          </p>
        )}

        {visibleCount < filteredResources.length && (
          <button
            type="button"
            className="mx-auto mt-10 block cursor-pointer px-7 py-3.5 font-bold border"
            onClick={() => setVisibleCount((count) => count + pageSize)}
          >
            Load More
          </button>
        )}
      </main>
      <Footer />
    </div>
  );
}

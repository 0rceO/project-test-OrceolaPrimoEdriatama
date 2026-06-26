import { useEffect, useState } from "react";
import "./IdeaList.css";

type Image = {
  id: number;
  mime: string;
  file_name: string;
  url: string;
};

type Idea = {
  id: number;
  slug: string;
  title: string;
  content: string;
  published_at: string;
  created_at: string;
  updated_at: string;
  small_image: Image[];
  medium_image: Image[];
};

type ApiResponse = {
  data: Idea[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

type SortOrder = "asc" | "desc";

export default function IdeaList() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const fetchIdeas = async () => {
    try {
        const params = new URLSearchParams({
          "page[number]": page.toString(),
          "page[size]": pageSize.toString(),
          append: "small_image,medium_image",
          sort: sortOrder === "asc"
          ? "published_at"
          : "-published_at",
        });

        const API =
          "https://suitmedia-backend.suitdev.com/api";

        const response = await fetch(
          `${API}/ideas?${params.toString()}`,
          {
            headers: {
            Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const result: ApiResponse = await response.json();
        console.log(result.data[0]);
        console.log(result.data[0].small_image);
        setIdeas(result.data);
        setTotal(result.meta.total);
        setTotalPages(result.meta.last_page);
        } catch (err) {
        console.error(err);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, [page, pageSize, sortOrder]);

  const startIndex = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIndex = Math.min(page * pageSize, total);

  const visiblePageNumbers = (() => {
    const maxButtons = 5;
    const half = Math.floor(maxButtons / 2);

    let start = Math.max(1, page - half);
    let end = start + maxButtons - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - maxButtons + 1);
    }

    return Array.from(
      { length: end - start + 1 },
      (_, i) => start + i
    );
  })();

  return (
    <>
      <div className="content-top flex items-center justify-between">
        <div className="left">
          <p>
            Showing {startIndex} - {endIndex} of {total}
          </p>
        </div>

        <div className="right flex-nowrap flex idea-controls">
          <label className="idea-control">
            <span className="idea-control-label">
              Show per page
            </span>

            <select
              value={pageSize}
              onChange={(e) => {
                setPage(1);
                setPageSize(Number(e.target.value));
              }}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </label>

          <label className="idea-control">
            <span className="idea-control-label">
              Sort by
            </span>

            <select
              value={sortOrder}
              onChange={(e) => {
                setPage(1);
                setSortOrder(e.target.value as SortOrder);
              }}
            >
              <option value="desc">Newest</option>
              <option value="asc">Oldest</option>
            </select>
          </label>
        </div>
      </div>

      <div className="content-bottom justify-center flex flex-col">
        <div className="idea-list grid">
          {ideas.map((idea) => (
            <div key={idea.id} className="idea-card">
              <div className="card-image-container">
                
                <img
                    className="card-image"
                    src={idea.small_image[0]?.url}
                    alt={idea.title}
                />
              </div>

              <div className="card-body">
                <p className="card-meta">
                  {new Date(idea.published_at).toLocaleDateString(
                    "id-ID",
                    {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </p>

                <h3 className="card-title">
                  {idea.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination justify-center flex">
          <button
            disabled={page === 1}
            onClick={() => setPage(1)}
          >
            First
          </button>

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>

          {visiblePageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              className={page === pageNumber ? "active" : ""}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(totalPages)}
          >
            Last
          </button>
        </div>
      </div>
    </>
  );
}
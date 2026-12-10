import { useParams } from "react-router-dom";
import { content } from "../Content";
import { MdArrowBack, MdOpenInNew, MdDescription } from "react-icons/md";

const ProjectDetail = () => {
  const { id } = useParams();
  const projectIndex = Number(id);
  const { Projects: projectsData } = content;
  const item = projectsData.project_content[projectIndex];

  if (!item) {
    return (
      <section className="bg-white min-h-screen py-14">
        <div className="md:container mx-auto px-5 text-center">
          <MdArrowBack className="w-8 h-8 mb-4 text-accent cursor-pointer" />
          <h2 className="text-2xl font-Inria font-bold text-dark_primary mb-2">
            Project tidak ditemukan
          </h2>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-dark_primary border border-dark_primary text-white px-5 py-2.5 font-medium text-sm hover:bg-accent transition-all duration-300"
          >
            Kembali ke daftar <MdArrowBack size={16} />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white scroll-mt-24 pt-24 min-h-[calc(100vh-64px)]">
      <div className="md:container px-5 py-14">
        {/* Tombol kembali */}
        <div className="mb-8 flex items-center gap-2 cursor-pointer">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-1 text-accent hover:text-dark_primary transition-colors"
          >
            <MdArrowBack size={20} />
          </button>
          <span className="font-Poppins font-medium text-sm text-accent hover:text-dark_primary transition-colors">
            Kembali ke daftar proyek
          </span>
        </div>

        {/* Gambar project */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-80 object-cover"
          />
        </div>

        {/* Judul & deskripsi singkat */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-Inria font-bold text-dark_primary line-clamp-2 mb-3">
            {item.title}
          </h1>
          <p className="font-Poppins text-[0.95rem] leading-relaxed text-slate-600 line-clamp-3 mb-6">
            {item.desc}
          </p>

          {/* Tags */}
          {item.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {item.tags.map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-Poppins text-[11px] sm:text-xs font-medium text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Link external */}
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit flex items-center gap-2 rounded-2xl bg-dark_primary border border-dark_primary text-white px-5 py-2.5 font-medium text-sm shadow-sm hover:bg-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
            >
              Kunjungi Situs Web
              <MdOpenInNew size={16} />
            </a>
          )}
        </div>

        {/* Detail project */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {item.detail && (
            <>
              {/* Deskripsi */}
              <div className="space-y-2">
                <h2 className="text-xl font-Inria font-bold text-dark_primary">
                  Deskripsi
                </h2>
                <p className="font-Poppins text-slate-600 leading-relaxed text-[0.95rem]">
                  {item.detail.description || item.desc}
                </p>
              </div>

              {/* Tentang */}
              <div className="space-y-2">
                <h2 className="text-xl font-Inria font-bold text-dark_primary">
                  Tentang
                </h2>
                <p className="font-Poppins text-slate-600 leading-relaxed text-[0.95rem]">
                  {item.detail.about || "-"}
                </p>
              </div>

              {/* Teknologi */}
              <div className="space-y-2">
                <h2 className="text-xl font-Inria font-bold text-dark_primary">
                  Teknologi
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(item.detail?.techStack || item.tags).map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-Poppins text-[11px] sm:text-xs font-medium text-slate-600"
                    >
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Peran */}
              <div className="space-y-2">
                <h2 className="text-xl font-Inria font-bold text-dark_primary">
                  Peran
                </h2>
                <p className="font-Poppins text-slate-600 leading-relaxed text-[0.95rem]">
                  {item.detail.role || "-"}
                </p>
              </div>

              {/* Dokumentasi */}
              {item.detail?.documentation?.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xl font-Inria font-bold text-dark_primary">
                    Dokumentasi
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {item.detail.documentation.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Dokumentasi ${idx + 1} - ${item.title}`}
                        className="w-full h-48 object-cover rounded-lg border border-slate-200"
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;

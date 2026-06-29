import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getProjects,
  createProject,
  archiveProject,
  restoreProject,
  deleteProject
} from '../services/projectService';
import ProjectCard from '../components/project/ProjectCard';
import ProjectForm from '../components/project/ProjectForm';
import { CardSkeleton } from '../components/common/Loader';
import {
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FolderKanban
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const dispatch = useDispatch();
  const { projects, total, page, pages, isLoading } = useSelector((state) => state.projects);

  const [formOpen, setFormOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('active'); // active, archived, or empty
  const [sort, setSort] = useState('newest'); // newest, oldest, alphabetical
  const [currentPage, setCurrentPage] = useState(1);

  // Debounced search trigger (local search input maps to query updates)
  useEffect(() => {
    const timer = setTimeout(() => {
      loadProjects();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, status, sort, currentPage]);

  const loadProjects = () => {
    dispatch(
      getProjects({
        search: search.trim(),
        status,
        sort,
        page: currentPage,
        limit: 6,
      })
    );
  };

  const handleCreateProject = async (formData) => {
    try {
      await dispatch(createProject(formData));
      toast.success('Workspace project initialized successfully!');
      setFormOpen(false);
      loadProjects();
    } catch (err) {
      toast.error(err || 'Failed to create project.');
    }
  };

  const handleArchive = async (id) => {
    try {
      await dispatch(archiveProject(id));
      toast.success('Project archived successfully.');
      loadProjects();
    } catch (err) {
      toast.error(err || 'Could not archive project.');
    }
  };

  const handleRestore = async (id) => {
    try {
      await dispatch(restoreProject(id));
      toast.success('Project restored successfully.');
      loadProjects();
    } catch (err) {
      toast.error(err || 'Could not restore project.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('WARNING: Deleting this project will permanently erase all associated tasks, Kanban states, and member assignments. Do you want to proceed?')) {
      try {
        await dispatch(deleteProject(id));
        toast.success('Project permanently deleted.');
        loadProjects();
      } catch (err) {
        toast.error(err || 'Failed to delete project.');
      }
    }
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* Title Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <FolderKanban className="h-6 w-6 text-indigo-500" />
            Workspace Projects
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Build clean architectures and assign tasks to collaborators.
          </p>
        </div>

        <button
          onClick={() => setFormOpen(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-750 text-white font-semibold text-xs px-4 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
        >
          <Plus className="h-4 w-4" />
          Create New Project
        </button>
      </div>

      {/* Filters Panel Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl bg-white border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800/80 backdrop-blur-md shadow-sm">
        
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2 pl-9 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 transition-all text-slate-700 dark:text-slate-250"
          />
          <Search className="absolute left-3 top-3.5 h-3.5 w-3.5 text-slate-400" />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2.5">
          <Filter className="h-4 w-4 text-slate-400 shrink-0" />
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-805 dark:bg-slate-950 py-2 px-3 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 transition-all text-slate-700 dark:text-slate-250 cursor-pointer"
          >
            <option value="active">Active status</option>
            <option value="archived">Archived status</option>
            <option value="">All statuses</option>
          </select>
        </div>

        {/* Sort Filter */}
        <div className="flex items-center gap-2.5">
          <ArrowUpDown className="h-4 w-4 text-slate-400 shrink-0" />
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-805 dark:bg-slate-950 py-2 px-3 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 transition-all text-slate-700 dark:text-slate-250 cursor-pointer"
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="alphabetical">Sort: Alphabetical</option>
          </select>
        </div>

        {/* Info label stats */}
        <div className="flex items-center justify-end text-xs font-semibold text-slate-400 px-2 select-none">
          Total: {total} Projects
        </div>

      </div>

      {/* Projects Grid Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <CardSkeleton key={n} />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center shadow-sm">
          <FolderKanban className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-700 mb-4" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">No projects found</h3>
          <p className="text-slate-400 text-xs mt-1 max-w-sm mx-auto leading-relaxed">
            Create a workspace project, configure milestones, and assign tasks to start collaborating.
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {projects.map((proj) => (
              <ProjectCard
                key={proj._id}
                project={proj}
                onArchive={handleArchive}
                onRestore={handleRestore}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Pagination Footer */}
      {pages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-805 pt-5 text-xs text-slate-400 font-semibold select-none">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-40 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(pages, currentPage + 1))}
            disabled={currentPage === pages}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-40 transition-all cursor-pointer"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Slide-out Panel Overlay for ProjectForm */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="w-full max-w-lg h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 overflow-y-auto"
          >
            <ProjectForm
              onSubmit={handleCreateProject}
              onClose={() => setFormOpen(false)}
            />
          </motion.div>
        </div>
      )}

    </div>
  );
};

export default Projects;

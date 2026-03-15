import React, { useEffect, useState } from 'react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, where, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { SolarProject } from '../types';
import { Trash2, ExternalLink, Clock, MapPin, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

interface ProjectListProps {
  onSelect: (project: SolarProject) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ onSelect }) => {
  const [projects, setProjects] = useState<SolarProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.currentUser) return;

    const path = 'projects';
    const q = query(
      collection(db, path),
      where('userId', '==', auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as SolarProject[];
      setProjects(projectsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const path = `projects/${id}`;
    try {
      await deleteDoc(doc(db, 'projects', id));
      setDeletingId(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  if (loading) return <div className="text-center py-12">Loading projects...</div>;

  if (projects.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-stone-300">
        <p className="text-stone-500">No projects saved yet. Start by calculating your solar potential!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div
          key={project.id}
          onClick={() => onSelect(project)}
          className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-lg text-stone-900 group-hover:text-amber-600 transition-colors">
              {project.name}
            </h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setDeletingId(project.id!);
              }}
              className="p-2 text-stone-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          {deletingId === project.id && (
            <div className="absolute inset-0 bg-white/95 rounded-2xl flex flex-col items-center justify-center p-6 z-10 animate-in fade-in zoom-in-95 duration-200">
              <AlertTriangle className="h-8 w-8 text-red-500 mb-2" />
              <p className="text-sm font-bold text-stone-900 mb-4">Delete this project?</p>
              <div className="flex space-x-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeletingId(null);
                  }}
                  className="px-4 py-2 text-xs font-bold text-stone-500 hover:text-stone-700"
                >
                  Cancel
                </button>
                <button
                  onClick={(e) => handleDelete(project.id!, e)}
                  className="px-4 py-2 text-xs font-bold bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2 text-sm text-stone-500 mb-6">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              {project.location.address || 'Custom Location'}
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              {format(new Date(project.createdAt), 'MMM d, yyyy')}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-stone-100">
            <span className="text-stone-900 font-semibold">{project.system.sizeKw} kW System</span>
            <ExternalLink className="h-4 w-4 text-stone-300 group-hover:text-amber-500" />
          </div>
        </div>
      ))}
    </div>
  );
};

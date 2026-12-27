import React, { useState } from 'react';
import {
  FolderArchive,
  Search,
  Download,
  FileText,
  Video,
  Presentation,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Eye,
  X,
} from 'lucide-react';
import { ResourceItem } from '../types';

interface ResourceLibraryViewProps {
  resources: ResourceItem[];
}

export const ResourceLibraryView: React.FC<ResourceLibraryViewProps> = ({ resources }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [previewResource, setPreviewResource] = useState<ResourceItem | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const formats = [
    { id: 'All', label: 'All Formats' },
    { id: 'PDF DOCUMENT', label: 'PDF Documents' },
    { id: 'VIDEO', label: 'Video Lectures' },
    { id: 'PPT SLIDES', label: 'PPT / PPTX Slides' },
    { id: 'TECHNICAL NOTE', label: 'Technical Notes' },
  ];

  const filteredResources = resources.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.uploader.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFormat = selectedFormat === 'All' || res.type === selectedFormat;

    return matchesSearch && matchesFormat;
  });

  const handleDownload = (res: ResourceItem) => {
    setDownloadSuccess(`Downloaded "${res.title}" successfully.`);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* 1. Header Box matching Screenshot Page 6, 19, 28, 37 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
            NATIONAL REPOSITORY
          </span>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            LIVE
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FolderArchive className="w-6 h-6 text-sky-700" />
          Central Learning Resource & Technical Manuals Library
        </h2>

        <p className="text-xs text-slate-600 max-w-3xl">
          Access standardized Standard Operating Procedures (SOPs), radar interpretation guides, numerical modeling manuals, and video lectures.
        </p>
      </div>

      {/* Download Alert Toast */}
      {downloadSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{downloadSuccess}</span>
        </div>
      )}

      {/* 2. Search & Format Filter Tabs matching Screenshot */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-4">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search manuals, SOPs, slides, or topics..."
            className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-[#082142] outline-hidden"
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100 text-xs">
          {formats.map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setSelectedFormat(fmt.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                selectedFormat === fmt.id
                  ? 'bg-[#082142] text-amber-300 shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center text-xs text-slate-500 font-medium px-1">
        <span>Displaying {filteredResources.length} approved government learning resources</span>
        <span className="text-[11px] text-slate-400 hidden sm:inline">
          Standard Formats: PDF, Video (MP4), PPT/PPTX, Notes
        </span>
      </div>

      {/* 3. Resource Cards Grid matching Screenshot Page 6, 19, 28, 37 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between overflow-hidden group hover:border-sky-300"
          >
            <div className="p-5 space-y-3">
              {/* Type Badge & File Size */}
              <div className="flex justify-between items-center">
                <span
                  className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded flex items-center gap-1 ${
                    res.type === 'VIDEO'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : res.type === 'PDF DOCUMENT'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : res.type === 'PPT SLIDES'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}
                >
                  {res.type === 'VIDEO' ? (
                    <Video className="w-3 h-3" />
                  ) : res.type === 'PPT SLIDES' ? (
                    <Presentation className="w-3 h-3" />
                  ) : (
                    <FileText className="w-3 h-3" />
                  )}
                  <span>{res.type}</span>
                </span>

                <span className="font-mono text-slate-400 text-xs font-semibold">
                  {res.fileSize}
                </span>
              </div>

              {/* Title */}
              <h3
                onClick={() => setPreviewResource(res)}
                className="font-bold text-slate-900 text-sm hover:text-sky-700 transition cursor-pointer line-clamp-2"
              >
                {res.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {res.description}
              </p>

              {/* Metadata */}
              <div className="pt-2 border-t border-slate-100 space-y-1 text-[11px] text-slate-500">
                <div>
                  Course: <strong className="text-slate-800">{res.courseCode}</strong>
                </div>
                <div>
                  Uploader: <span className="text-slate-700 font-medium">{res.uploader}</span>
                </div>
                <div>
                  Department: <span className="text-slate-700">{res.department}</span>
                </div>
              </div>
            </div>

            {/* Bottom Download & License Row */}
            <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[10px] font-medium text-slate-400">{res.license}</span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPreviewResource(res)}
                  className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition"
                  title="Preview"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDownload(res)}
                  className="px-3 py-1.5 bg-[#082142] hover:bg-[#143b6c] text-white font-bold text-xs rounded transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resource</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-[#082142] text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono text-amber-300">{previewResource.type}</span>
                <h3 className="font-bold text-sm text-white">{previewResource.title}</h3>
              </div>
              <button
                onClick={() => setPreviewResource(null)}
                className="text-slate-300 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700">
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <p className="font-semibold text-slate-900">{previewResource.description}</p>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                  <div>Department: {previewResource.department}</div>
                  <div>Uploader: {previewResource.uploader}</div>
                  <div>File Size: {previewResource.fileSize}</div>
                  <div>Accreditation: {previewResource.license}</div>
                </div>
              </div>

              <div className="p-6 border border-dashed border-slate-300 rounded-lg text-center bg-slate-50/50">
                <FileText className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                <p className="font-bold text-slate-800">MoES Protected Document Viewer</p>
                <p className="text-slate-500 text-[11px] mt-1">
                  Full document has been verified under CERT-In encryption standards.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => {
                    handleDownload(previewResource);
                    setPreviewResource(null);
                  }}
                  className="px-4 py-2 bg-[#082142] hover:bg-[#143b6c] text-white font-bold text-xs rounded-lg flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Document ({previewResource.fileSize})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

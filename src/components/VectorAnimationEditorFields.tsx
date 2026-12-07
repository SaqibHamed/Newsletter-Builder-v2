import React, { useRef, useState } from 'react';
import {
  Upload,
  Code2,
  Globe,
  RotateCcw,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Info,
} from 'lucide-react';
import { VectorAnimationNode } from '../types';
import {
  VECTOR_ANIMATION_PRESETS,
  sanitizeSvgMarkup,
  svgToSafeDataUri,
  sanitizeSafeUrl,
} from '../utils/svgAnimation';

interface VectorAnimationEditorFieldsProps {
  node: VectorAnimationNode;
  onUpdateNode: (updated: VectorAnimationNode) => void;
}

const MAX_SVG_FILE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB Schutz für localStorage & E-Mail-Grösse

const WIDTH_PRESETS = [
  { label: '180px', value: 180 },
  { label: '320px', value: 320 },
  { label: '440px', value: 440 },
  { label: 'Voll (100%)', value: 536 },
];

const BG_PRESETS = [
  { label: 'Transparent', value: 'transparent', swatch: 'bg-white border-dashed border-zinc-300' },
  { label: 'Hellgrau', value: '#F4F4F6', swatch: 'bg-[#F4F4F6] border-zinc-300' },
  { label: 'Weiss', value: '#FFFFFF', swatch: 'bg-white border-zinc-300' },
  { label: 'autolina Blau', value: '#2E3E6C', swatch: 'bg-[#2E3E6C] border-[#2E3E6C]' },
];

export const VectorAnimationEditorFields: React.FC<VectorAnimationEditorFieldsProps> = ({
  node,
  onUpdateNode,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [replayKey, setReplayKey] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragOverFile, setIsDragOverFile] = useState(false);

  const sanitized = node.sourceMode === 'code' ? sanitizeSvgMarkup(node.svgCode) : null;
  const previewSrc =
    node.sourceMode === 'code'
      ? svgToSafeDataUri(node.svgCode)
      : sanitizeSafeUrl(node.svgUrl, { allowTemplateTag: false }) || null;

  const processSvgFile = (file: File) => {
    setUploadError(null);
    const isSvgFile =
      file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');
    if (!isSvgFile) {
      setUploadError('Bitte nur SVG-Dateien (.svg) hochladen.');
      return;
    }
    if (file.size > MAX_SVG_FILE_BYTES) {
      setUploadError('SVG-Datei ist zu gross (max. 1.5 MB).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const check = sanitizeSvgMarkup(reader.result);
        if (!check.isValid) {
          setUploadError(check.error || 'Ungültige SVG-Datei.');
          return;
        }
        const baseName = file.name.replace(/\.svg$/i, '').replace(/[-_]+/g, ' ');
        onUpdateNode({
          ...node,
          sourceMode: 'code',
          svgCode: check.svg,
          maxWidth: 536,
          altText: node.altText && node.altText !== 'Bestätigung Animation' ? node.altText : baseName || 'VectorAnimation',
        });
        setReplayKey((k) => k + 1);
      }
    };
    reader.readAsText(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSvgFile(file);
    }
    e.target.value = '';
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOverFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSvgFile(file);
    }
  };

  const currentWidth = node.maxWidth || 536;
  const currentBg = node.backgroundColor || 'transparent';
  const currentAlign = node.align || 'center';

  return (
    <div className="space-y-3">
      {/* Live Vorschau (füllt den verfügbaren Platz vollständig aus) + Replay */}
      <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 overflow-hidden">
        <div className="px-2.5 py-1.5 border-b border-zinc-200/80 bg-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {node.sourceMode === 'code' ? (
              sanitized?.isValid ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-1.5 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3 text-teal-600 shrink-0" />
                  {sanitized.hasAnimation ? 'Animiertes SVG' : 'Statisches SVG'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-red-700 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded truncate">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  SVG ungültig
                </span>
              )
            ) : previewSrc ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded">
                <Globe className="w-3 h-3 shrink-0" />
                Externe SVG-URL
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                <AlertCircle className="w-3 h-3 shrink-0" />
                URL fehlt / ungültig
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="px-2 py-0.5 text-[10px] font-semibold text-zinc-700 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded border border-zinc-200 flex items-center gap-1 transition-colors shrink-0"
            title="Animation neu starten"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Neu abspielen</span>
          </button>
        </div>

        <div className="p-2 flex items-center justify-center min-h-[140px]">
          {previewSrc ? (
            <div
              className="w-full flex items-center justify-center transition-all"
              style={{
                backgroundColor: currentBg === 'transparent' ? 'transparent' : currentBg,
                borderRadius: `${node.borderRadius ?? 12}px`,
                padding: currentBg === 'transparent' ? '0px' : '12px',
              }}
            >
              <img
                key={replayKey}
                src={previewSrc}
                alt={node.altText || 'VectorAnimation'}
                className="w-full h-auto block select-none"
              />
            </div>
          ) : (
            <div className="text-center py-4 px-3">
              <Sparkles className="w-5 h-5 text-zinc-300 mx-auto mb-1" />
              <p className="text-[11px] text-zinc-500">
                {node.sourceMode === 'code'
                  ? sanitized?.error || 'SVG-Datei hochladen oder Code einfügen'
                  : 'Gültige https://...svg URL eingeben'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quelle: SVG-Code / Upload vs SVG-URL */}
      <div>
        <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
          SVG-Quelle (Lottie-ähnliche Vektor-Animation)
        </label>
        <div className="grid grid-cols-2 gap-1 p-0.5 bg-zinc-100 border border-zinc-200 rounded-lg">
          <button
            type="button"
            onClick={() => onUpdateNode({ ...node, sourceMode: 'code' })}
            className={`py-1.5 px-2 rounded-md text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
              node.sourceMode === 'code'
                ? 'bg-white text-zinc-900 shadow-2xs border border-zinc-200/80'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>SVG-Datei / Code</span>
          </button>
          <button
            type="button"
            onClick={() => onUpdateNode({ ...node, sourceMode: 'url' })}
            className={`py-1.5 px-2 rounded-md text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
              node.sourceMode === 'url'
                ? 'bg-white text-zinc-900 shadow-2xs border border-zinc-200/80'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Gehostete SVG-URL</span>
          </button>
        </div>
      </div>

      {node.sourceMode === 'code' ? (
        <div className="space-y-2.5">
          {/* Drag & Drop / File Upload für .svg */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragOverFile(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragOverFile(false);
            }}
            onDrop={handleFileDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`p-2.5 rounded-lg border-2 border-dashed transition-colors cursor-pointer flex items-center justify-between gap-2 ${
              isDragOverFile
                ? 'border-teal-500 bg-teal-50/70'
                : 'border-zinc-200 hover:border-zinc-400 bg-zinc-50/50 hover:bg-zinc-50'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="p-1.5 rounded-md bg-white border border-zinc-200 text-zinc-700 shrink-0">
                <Upload className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-zinc-800 truncate">
                  Animierte .svg Datei hochladen oder hierher ziehen
                </p>
                <p className="text-[10px] text-zinc-500 truncate">
                  Unterstützt CSS @keyframes &amp; SMIL (z.B. SVGator, Jitter, Lottielab)
                </p>
              </div>
            </div>
            <span className="px-2 py-1 rounded bg-zinc-900 text-white text-[10px] font-semibold shrink-0">
              Wählen
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".svg,image/svg+xml"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {uploadError && (
            <div className="p-2 rounded-lg bg-red-50 border border-red-200 text-[11px] text-red-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{uploadError}</span>
            </div>
          )}

          {/* Presets */}
          <div>
            <span className="block text-[10px] font-medium text-zinc-500 mb-1">
              Schnellauswahl autolina Vektor-Animationen:
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {VECTOR_ANIMATION_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onUpdateNode({
                      ...node,
                      sourceMode: 'code',
                      svgCode: preset.svgCode,
                      altText: preset.altText,
                      maxWidth: node.maxWidth || 536,
                    });
                    setReplayKey((k) => k + 1);
                  }}
                  className="text-left px-2 py-1.5 bg-zinc-50 hover:bg-teal-50/70 border border-zinc-200 hover:border-teal-300 rounded-md transition-colors"
                  title={preset.description}
                >
                  <span className="block text-[11px] font-semibold text-zinc-800 truncate">
                    {preset.label}
                  </span>
                  <span className="block text-[9px] text-zinc-500 truncate">
                    {preset.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Raw SVG Code Textarea */}
          <div>
            <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
              SVG-Code (&lt;svg&gt;...&lt;/svg&gt;)
            </label>
            <textarea
              rows={7}
              value={node.svgCode}
              onChange={(e) => {
                setUploadError(null);
                const nextCode = e.target.value;
                const wasPreset = VECTOR_ANIMATION_PRESETS.some((p) => p.svgCode === node.svgCode);
                onUpdateNode({
                  ...node,
                  svgCode: nextCode,
                  maxWidth: wasPreset && (node.maxWidth || 0) < 536 ? 536 : node.maxWidth || 536,
                });
              }}
              className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-[11px] font-mono leading-relaxed focus:ring-1 focus:ring-zinc-900 focus:outline-none resize-y bg-white"
              placeholder='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 536 300">...</svg>'
              spellCheck={false}
            />
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            SVG-Datei URL (https://.../*.svg)
          </label>
          <input
            type="url"
            value={node.svgUrl}
            onChange={(e) =>
              onUpdateNode({
                ...node,
                svgUrl: e.target.value,
                maxWidth: !node.svgUrl && (node.maxWidth || 0) < 536 ? 536 : node.maxWidth || 536,
              })
            }
            className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-xs font-mono focus:ring-1 focus:ring-zinc-900 focus:outline-none"
            placeholder="https://cdn.autolina.ch/animations/success.svg"
          />
          <p className="text-[10px] text-zinc-500 mt-1">
            Die hinterlegte SVG-Datei wird als animierte Vektorgrafik eingebunden.
          </p>
        </div>
      )}

      {/* Breite & Ausrichtung */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-zinc-100">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[11px] font-semibold text-zinc-700">
              Breite (px)
            </label>
            <span className="text-[10px] font-mono text-zinc-500">
              {currentWidth >= 536 ? 'Voll (100%)' : `${currentWidth}px`}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1 mb-1.5">
            {WIDTH_PRESETS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onUpdateNode({ ...node, maxWidth: opt.value })}
                className={`py-1 px-1 rounded text-[10px] font-semibold border transition-colors ${
                  currentWidth === opt.value
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                }`}
              >
                {opt.value === 536 ? 'Voll' : `${opt.value}`}
              </button>
            ))}
          </div>
          <input
            type="range"
            min={64}
            max={536}
            step={8}
            value={currentWidth}
            onChange={(e) => onUpdateNode({ ...node, maxWidth: Number(e.target.value) })}
            className="w-full accent-zinc-900 h-1.5 cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Ausrichtung &amp; Hintergrund
          </label>
          <div className="flex gap-1 mb-1.5">
            {(
              [
                { value: 'left', icon: AlignLeft, label: 'Links' },
                { value: 'center', icon: AlignCenter, label: 'Mitte' },
                { value: 'right', icon: AlignRight, label: 'Rechts' },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onUpdateNode({ ...node, align: opt.value })}
                  title={opt.label}
                  className={`flex-1 py-1 rounded border flex items-center justify-center transition-colors ${
                    currentAlign === opt.value
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1">
            {BG_PRESETS.map((bg) => (
              <button
                key={bg.value}
                type="button"
                onClick={() => onUpdateNode({ ...node, backgroundColor: bg.value })}
                title={`Hintergrund: ${bg.label}`}
                className={`flex-1 py-1 px-1 rounded border text-[9px] font-medium flex items-center justify-center gap-1 transition-all ${
                  currentBg === bg.value
                    ? 'border-zinc-900 ring-1 ring-zinc-900 bg-zinc-50 text-zinc-900 font-semibold'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full border shrink-0 ${bg.swatch}`} />
                <span className="truncate hidden sm:inline">
                  {bg.value === 'transparent' ? 'Ohne' : bg.label.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alt-Text, Bildunterschrift & Link */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Alt-Text
          </label>
          <input
            type="text"
            value={node.altText || ''}
            onChange={(e) => onUpdateNode({ ...node, altText: e.target.value })}
            className="w-full px-2.5 py-1 border border-zinc-200 rounded-lg text-xs"
            placeholder="Beschreibung der Animation..."
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Bildunterschrift (Optional)
          </label>
          <input
            type="text"
            value={node.caption || ''}
            onChange={(e) => onUpdateNode({ ...node, caption: e.target.value })}
            className="w-full px-2.5 py-1 border border-zinc-200 rounded-lg text-xs"
            placeholder="Optionale Legende..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Klick-Link (Optional)
          </label>
          <input
            type="url"
            value={node.linkUrl || ''}
            onChange={(e) => onUpdateNode({ ...node, linkUrl: e.target.value })}
            className="w-full px-2.5 py-1 border border-zinc-200 rounded-lg text-xs font-mono"
            placeholder="https://www.autolina.ch"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Fallback-Bild PNG/GIF (Optional)
          </label>
          <input
            type="url"
            value={node.fallbackImageUrl || ''}
            onChange={(e) => onUpdateNode({ ...node, fallbackImageUrl: e.target.value })}
            className="w-full px-2.5 py-1 border border-zinc-200 rounded-lg text-xs font-mono"
            placeholder="https://.../fallback.png (für Outlook)"
          />
        </div>
      </div>

      {/* E-Mail Client Info */}
      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-600 flex items-start gap-1.5 leading-relaxed">
        <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
        <span>
          Animierte SVGs spielen in Apple Mail &amp; modernen Browsern direkt ab. Mit einem optionalen PNG/GIF-Fallback wird auch Outlook Desktop sauber abgedeckt.
        </span>
      </div>
    </div>
  );
};

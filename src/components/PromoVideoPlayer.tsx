import React, { useRef, useState } from 'react';
import { Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface PromoVideoPlayerProps {
  src: string;
  onContactClick: () => void;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Modern HTML5 Video Player tailored for JMW PLACE:
 * - Never autoplays with sound (starts paused on frame preview, user initiates playback with sound)
 * - Preserves 100% original aspect ratio (object-contain, zero crop/stretch/distortion)
 * - Full-width widescreen cinema stage on desktop so there are no empty lateral gaps
 * - Responsive Play/Pause, Scrub Timeline, Volume Slider, Mute, and Fullscreen controls
 */
export const PromoVideoPlayer: React.FC<PromoVideoPlayerProps> = ({ src, onContactClick }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasEnded, setHasEnded] = useState(false);

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    try {
      if (vid.paused || vid.ended) {
        if (vid.ended) {
          vid.currentTime = 0;
        }
        await vid.play();
        setIsPlaying(true);
        setHasEnded(false);
      } else {
        vid.pause();
        setIsPlaying(false);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (vid) {
      vid.volume = nextVol;
      vid.muted = nextVol === 0;
    }
    setIsMuted(nextVol === 0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (vid) {
      vid.currentTime = nextTime;
    }
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-gradient-to-br from-[#0D121F] via-[#07080D] to-[#050507] shadow-2xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Video Viewport Stage — Preserves 100% original aspect ratio without cropping or stretching */}
        <div className="lg:col-span-7 relative bg-[#040508] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          <div
            onClick={togglePlay}
            className="relative w-full flex items-center justify-center cursor-pointer min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] px-2 pt-3"
          >
            <video
              ref={videoRef}
              src={`${src}#t=0.1`}
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setHasEnded(true);
              }}
              className="max-h-[540px] w-full h-auto object-contain rounded-xl select-none"
            >
              Seu navegador não suporta reprodução nativa de vídeo.
            </video>

            {/* Centered Play Overlay when paused */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex flex-col items-center justify-center transition-opacity">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  aria-label={hasEnded ? 'Assistir novamente' : 'Reproduzir vídeo de apresentação'}
                  className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-[#E5C453] to-[#C8A028] text-[#050507] flex items-center justify-center shadow-[0_12px_36px_rgba(212,175,55,0.38)] hover:scale-105 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
                >
                  {hasEnded ? (
                    <RotateCcw className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 fill-current ml-1" />
                  )}
                </button>
                <span className="mt-3.5 text-xs sm:text-sm font-medium text-white tracking-wide drop-shadow">
                  {hasEnded ? 'Assistir novamente' : 'Toque para assistir com áudio'}
                </span>
              </div>
            )}
          </div>

          {/* Modern Integrated Controls Bar */}
          <div className="w-full px-5 py-3.5 bg-[#08090F]/95 border-t border-white/10 flex flex-col gap-2.5">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Progresso do vídeo"
              className="w-full h-1.5 accent-[#D4AF37] bg-zinc-800 rounded-lg cursor-pointer"
            />
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <span className="text-xs text-zinc-300 font-mono-tabular whitespace-nowrap">
                  {formatDuration(currentTime)} / {formatDuration(duration)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar vídeo'}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-[#DC2626]" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  aria-label="Controle de volume"
                  className="hidden sm:block w-24 h-1.5 accent-[#D4AF37] bg-zinc-800 rounded-lg cursor-pointer"
                />
                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Tela cheia"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Cinema Stage Companion Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-b from-[#0A1628]/90 to-[#06070B]">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              APRESENTAÇÃO OFICIAL · JMW PLACE
            </p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-white leading-tight">
              Atendimento próximo, aparelhos selecionados e garantia real.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Assista ao vídeo oficial da nossa equipe e conheça o padrão de atendimento JMW PLACE:
              iPhones novos lacrados com garantia Apple, seminovos selecionados e acompanhamento
              completo até a entrega.
            </p>

            <div className="mt-6 pt-6 border-t border-white/10 divide-y divide-white/[0.06]">
              <div className="pb-3.5">
                <h4 className="text-sm font-semibold text-white">01. Novos Lacrados & Seminovos</h4>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  Procedência transparente, garantia e orientação completa para escolher a capacidade ideal.
                </p>
              </div>
              <div className="py-3.5">
                <h4 className="text-sm font-semibold text-white">02. Suporte Completo da Equipe</h4>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  Atendimento individualizado pelo WhatsApp para tirar todas as dúvidas antes do pedido.
                </p>
              </div>
              <div className="pt-3.5">
                <h4 className="text-sm font-semibold text-white">03. Entrega Ágil e Segura</h4>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  Envio organizado em até 2 dias úteis após confirmação do pagamento e atendimento especial em Atibaia e região.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/5511973839714"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-b from-[#E5C453] to-[#C8A028] hover:from-[#F0D26C] hover:to-[#D4AF37] text-[#050507] font-semibold text-sm text-center transition-colors whitespace-nowrap"
            >
              Chamar no WhatsApp
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className="py-3.5 px-5 rounded-xl border border-white/15 hover:border-[#D4AF37]/60 text-white font-medium text-sm text-center transition-colors whitespace-nowrap cursor-pointer"
            >
              Ver Canais Oficiais
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Uploader } from './components/Uploader';
import { Workspace } from './components/Workspace';
import { BatchCompressor } from './components/BatchCompressor';
import { VideoConverter } from './components/VideoConverter';
import { Store } from './components/Store';
import { AdminPanel } from './components/AdminPanel';
import { AppState, FileMetadata, MaterialAsset, UserRecord, AppSettings } from './types';

declare var SVGA: any;

const MOCK_USER: UserRecord = {
  id: 'mock-user-id',
  email: 'designer@example.com',
  name: 'Designer',
  role: 'admin',
  isVIP: true,
  isApproved: true,
  status: 'active',
  subscriptionType: 'yearly',
  freeAttempts: 10,
  coins: 9999,
  subscriptionExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
  createdAt: new Date(),
  lastLogin: new Date()
};

const DEFAULT_SETTINGS: AppSettings = {
  appName: 'SVGA Armed Designer',
  logoUrl: '',
  backgroundUrl: '/background.png',
  isRegistrationOpen: true,
  costs: {
    svgaProcess: 0,
    batchCompress: 0,
    vipPrice: 0
  }
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [fileMetadata, setFileMetadata] = useState<FileMetadata | null>(null);
  // Initialize with mock data
  const [currentUser, setCurrentUser] = useState<UserRecord | null>(MOCK_USER);
  const [settings, setSettings] = useState<AppSettings | null>(DEFAULT_SETTINGS);

  const handleFileUpload = useCallback(async (file: File) => {
    const fileUrl = URL.createObjectURL(file);

    if (file.name.toLowerCase().endsWith('.mp4')) {
        try {
           const video = document.createElement('video');
           video.src = fileUrl;
           video.muted = true;
           video.playsInline = true;
           await video.play();
           video.pause();
           
           const duration = video.duration;
           
           if (duration > 10) {
              alert("عذراً، يجب أن يكون الفيديو أقل من 10 ثوانٍ لتجنب انهيار المتصفح.");
              URL.revokeObjectURL(fileUrl);
              return;
           }

           const vw = video.videoWidth;
           const vh = video.videoHeight;
           // Increase FPS to 30 for smoother playback and better quality
           const fps = 30; 
           const totalFrames = Math.floor(duration * fps);

           const canvas = document.createElement('canvas');
           canvas.width = vw;
           canvas.height = vh;
           const ctx = canvas.getContext('2d');
           
           const newLayerImages: Record<string, string> = {};
           const newSprites: any[] = [];
           
           for (let i = 0; i < totalFrames; i++) {
               const time = i / fps;
               video.currentTime = time;
               await new Promise(r => {
                   const onSeek = () => {
                       video.removeEventListener('seeked', onSeek);
                       r(null);
                   };
                   video.addEventListener('seeked', onSeek);
               });
               
               if (ctx) {
                   ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                   const quality = 0.8;
                   const dataUrl = canvas.toDataURL('image/png', quality);
                   const key = `v_frame_${i}`;
                   newLayerImages[key] = dataUrl;
                   
                   const frames = [];
                   for (let f = 0; f < totalFrames; f++) {
                       frames.push({
                           alpha: f === i ? 1.0 : 0.0,
                           layout: { x: 0, y: 0, width: canvas.width, height: canvas.height },
                           transform: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }
                       });
                   }
                   
                   newSprites.push({
                       imageKey: key,
                       frames: frames,
                       matteKey: ""
                   });
               }
           }

           const meta: FileMetadata = {
               name: file.name, size: file.size, type: 'MP4',
               dimensions: { width: canvas.width, height: canvas.height },
               fps: fps, frames: totalFrames, assets: [], 
               videoItem: {
                   version: "2.0",
                   videoSize: { width: canvas.width, height: canvas.height },
                   FPS: fps,
                   frames: totalFrames,
                   images: newLayerImages,
                   sprites: newSprites,
                   audios: [] 
               },
               fileUrl: fileUrl 
           };
           
           setFileMetadata(meta);
           setState(AppState.PROCESSING);

        } catch (e) {
            console.error(e);
            alert("فشل معالجة ملف MP4");
            URL.revokeObjectURL(fileUrl);
        }
        return;
    }

    if (!file || !file.name.toLowerCase().endsWith('.svga')) return;
    
    try {
      const parser = new SVGA.Parser();
      parser.load(fileUrl, (videoItem: any) => {
        const meta: FileMetadata = {
          name: file.name, size: file.size, type: 'SVGA',
          dimensions: { width: videoItem.videoSize?.width || 0, height: videoItem.videoSize?.height || 0 },
          fps: videoItem.FPS || 30, frames: videoItem.frames || 0, assets: [], videoItem,
          fileUrl: fileUrl 
        };
        
        setFileMetadata(meta);
        setState(AppState.PROCESSING);
      }, (err: any) => {
        console.error("SVGA Load Error:", err);
        alert("فشل في قراءة ملف SVGA.");
        URL.revokeObjectURL(fileUrl);
      });
    } catch (err) {
      setState(AppState.IDLE);
    }
  }, [currentUser, settings]);

  const handleReset = useCallback(() => {
    if (fileMetadata?.fileUrl) {
      URL.revokeObjectURL(fileMetadata.fileUrl);
    }
    setState(AppState.IDLE);
    setFileMetadata(null);
  }, [fileMetadata]);

  const dynamicBgStyle: React.CSSProperties = settings?.backgroundUrl ? {
    backgroundImage: `linear-gradient(rgba(2, 6, 23, 0.4), rgba(2, 6, 23, 0.4)), url(${settings.backgroundUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  } : {};

  return (
    <div className="min-h-screen text-slate-200 overflow-x-hidden relative" style={dynamicBgStyle}>
      {!settings?.backgroundUrl && <div className="fixed inset-0 bg-[#020617] -z-10" />}
      
      <Header 
        onLogoClick={handleReset} 
        isAdmin={currentUser?.role === 'admin'} 
        currentUser={currentUser}
        onAdminToggle={() => setState(AppState.ADMIN_PANEL)}
        onLogout={() => {
          setCurrentUser(null);
          setState(AppState.IDLE);
        }}
        isAdminOpen={state === AppState.ADMIN_PANEL}
        onBatchOpen={() => {
          setState(AppState.BATCH_COMPRESSOR);
        }}
        onStoreOpen={() => setState(AppState.STORE)}
        onConverterOpen={() => {
          setState(AppState.VIDEO_CONVERTER);
        }}
        currentTab={state === AppState.BATCH_COMPRESSOR ? 'batch' : state === AppState.STORE ? 'store' : state === AppState.VIDEO_CONVERTER ? 'converter' : 'svga'}
      />
      
      <div className="flex pt-20 h-screen overflow-hidden relative">
        <main className={`flex-1 overflow-y-auto transition-all duration-700 custom-scrollbar mr-0`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
            {state === AppState.IDLE && (
              <div className="py-10 sm:py-20 animate-in fade-in zoom-in duration-700">
                <Uploader 
                  onUpload={handleFileUpload} 
                  isUploading={false} 
                  onConverterOpen={() => {
                    setState(AppState.VIDEO_CONVERTER);
                  }}
                />
              </div>
            )}
            {state === AppState.ADMIN_PANEL && (
              <AdminPanel currentUser={currentUser} />
            )}
            {state === AppState.PROCESSING && fileMetadata && (
              <Workspace metadata={fileMetadata} onCancel={handleReset} settings={settings} currentUser={currentUser} />
            )}
            {state === AppState.BATCH_COMPRESSOR && (
              <BatchCompressor onCancel={handleReset} currentUser={currentUser} />
            )}
            {state === AppState.STORE && (
              <Store currentUser={currentUser} onLoginRequired={() => {}} />
            )}
            {state === AppState.VIDEO_CONVERTER && (
              <VideoConverter currentUser={currentUser} onCancel={handleReset} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

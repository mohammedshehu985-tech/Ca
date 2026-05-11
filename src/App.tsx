/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Search, 
  Home, 
  TrendingUp, 
  Clock, 
  Heart, 
  Download, 
  MoreVertical,
  Menu,
  X,
  Music2,
  ListMusic,
  Mic2,
  Radio
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Track } from './types';
import { cn } from '@/lib/utils';

const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Midnight City',
    artist: 'M83',
    coverUrl: 'https://picsum.photos/seed/midnight/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '4:03',
    plays: '1.2M',
    genre: 'Electronic'
  },
  {
    id: '2',
    title: 'Starboy',
    artist: 'The Weeknd',
    coverUrl: 'https://picsum.photos/seed/starboy/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '3:50',
    plays: '2.5M',
    genre: 'R&B'
  },
  {
    id: '3',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    coverUrl: 'https://picsum.photos/seed/blinding/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '3:20',
    plays: '3.1M',
    genre: 'Pop'
  },
  {
    id: '4',
    title: 'Levitating',
    artist: 'Dua Lipa',
    coverUrl: 'https://picsum.photos/seed/levitating/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: '3:23',
    plays: '1.8M',
    genre: 'Pop'
  },
  {
    id: '5',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    coverUrl: 'https://picsum.photos/seed/heat/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: '3:58',
    plays: '2.2M',
    genre: 'Indie'
  },
  {
    id: '6',
    title: 'Save Your Tears',
    artist: 'The Weeknd',
    coverUrl: 'https://picsum.photos/seed/tears/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: '3:35',
    plays: '1.5M',
    genre: 'Synth-pop'
  },
  {
    id: '7',
    title: 'Stay',
    artist: 'The Kid LAROI & Justin Bieber',
    coverUrl: 'https://picsum.photos/seed/stay/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    duration: '2:21',
    plays: '2.8M',
    genre: 'Pop'
  },
  {
    id: '8',
    title: 'Peaches',
    artist: 'Justin Bieber',
    coverUrl: 'https://picsum.photos/seed/peaches/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: '3:18',
    plays: '1.9M',
    genre: 'R&B'
  },
  {
    id: '9',
    title: 'As It Was',
    artist: 'Harry Styles',
    coverUrl: 'https://picsum.photos/seed/asitwas/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: '2:47',
    plays: '4.2M',
    genre: 'Pop'
  },
  {
    id: '10',
    title: 'Bad Habit',
    artist: 'Steve Lacy',
    coverUrl: 'https://picsum.photos/seed/badhabit/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: '3:52',
    plays: '1.1M',
    genre: 'R&B'
  },
  {
    id: '11',
    title: 'About Damn Time',
    artist: 'Lizzo',
    coverUrl: 'https://picsum.photos/seed/lizzo/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    duration: '3:11',
    plays: '2.3M',
    genre: 'Pop'
  },
  {
    id: '12',
    title: 'First Class',
    artist: 'Jack Harlow',
    coverUrl: 'https://picsum.photos/seed/jack/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    duration: '2:53',
    plays: '3.5M',
    genre: 'Hip Hop'
  },
  {
    id: '13',
    title: 'Wait For U',
    artist: 'Future ft. Drake',
    coverUrl: 'https://picsum.photos/seed/future/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    duration: '3:09',
    plays: '2.7M',
    genre: 'Hip Hop'
  },
  {
    id: '14',
    title: 'N95',
    artist: 'Kendrick Lamar',
    coverUrl: 'https://picsum.photos/seed/kendrick/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    duration: '3:15',
    plays: '5.1M',
    genre: 'Hip Hop'
  },
  {
    id: '15',
    title: 'Glimpse of Us',
    artist: 'Joji',
    coverUrl: 'https://picsum.photos/seed/joji/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    duration: '3:53',
    plays: '1.6M',
    genre: 'Lo-fi'
  },
  {
    id: '16',
    title: 'Running Up That Hill',
    artist: 'Kate Bush',
    coverUrl: 'https://picsum.photos/seed/kate/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    duration: '4:58',
    plays: '8.2M',
    genre: 'Art Pop'
  }
];

type View = 'home' | 'trending' | 'playlists' | 'artists' | 'recent' | 'favorites' | 'downloads' | 'radio' | 'genres' | 'profile' | 'settings';

export default function App() {
  const [tracks, setTracks] = useState<Track[]>(MOCK_TRACKS);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(MOCK_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<View>('home');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration && isFinite(duration) && duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      if (duration && isFinite(duration)) {
        const seekTime = (value[0] / 100) * duration;
        if (isFinite(seekTime)) {
          audioRef.current.currentTime = seekTime;
          setProgress(value[0]);
        }
      }
    }
  };

  const handleDownload = (track: Track) => {
    const link = document.createElement('a');
    link.href = track.audioUrl;
    link.download = `${track.artist} - ${track.title}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    const currentIndex = tracks.findIndex(t => t.id === currentTrack?.id);
    const nextIndex = (currentIndex + 1) % tracks.length;
    setCurrentTrack(tracks[nextIndex]);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    const currentIndex = tracks.findIndex(t => t.id === currentTrack?.id);
    const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrack(tracks[prevIndex]);
    setIsPlaying(true);
  };

  const filteredTracks = tracks.filter(track => 
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpload = (newTrack: Omit<Track, 'id' | 'plays'>) => {
    const track: Track = {
      ...newTrack,
      id: Math.random().toString(36).substr(2, 9),
      plays: '0'
    };
    setTracks([track, ...tracks]);
    setIsUploadModalOpen(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="space-y-10">
            {/* Hero Section */}
            <section>
              <div className="relative h-[300px] rounded-3xl overflow-hidden group">
                <img 
                  src="https://picsum.photos/seed/music-hero/1200/400" 
                  alt="Hero" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center p-12">
                  <Badge className="w-fit mb-4 bg-primary text-primary-foreground border-none">Featured Artist</Badge>
                  <h2 className="text-5xl font-black mb-2 tracking-tighter">THE WEEKND</h2>
                  <p className="text-lg text-gray-300 mb-6 max-w-md">Experience the latest hits from the king of modern R&B. Stream his new album now.</p>
                  <div className="flex gap-4">
                    <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90">Play Now</Button>
                    <Button size="lg" variant="outline" className="rounded-full px-8 bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20">Follow</Button>
                  </div>
                </div>
              </div>
            </section>

            {/* Trending Section */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold tracking-tight">Trending Now</h3>
                <Button variant="link" className="text-primary hover:text-primary/80 p-0" onClick={() => setCurrentView('trending')}>View All</Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredTracks.slice(0, 5).map((track) => (
                  <AudioCard 
                    key={track.id} 
                    track={track} 
                    isActive={currentTrack?.id === track.id}
                    onPlay={() => {
                      setCurrentTrack(track);
                      setIsPlaying(true);
                    }}
                    onDownload={() => handleDownload(track)}
                  />
                ))}
              </div>
            </section>

            {/* New Releases */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold tracking-tight">New Releases</h3>
                <Button variant="link" className="text-primary hover:text-primary/80 p-0">View All</Button>
              </div>
              <div className="space-y-1">
                {filteredTracks.map((track, index) => (
                  <TrackListItem 
                    key={track.id} 
                    track={track} 
                    index={index + 1}
                    isActive={currentTrack?.id === track.id}
                    isPlaying={isPlaying && currentTrack?.id === track.id}
                    onPlay={() => {
                      if (currentTrack?.id === track.id) {
                        setIsPlaying(!isPlaying);
                      } else {
                        setCurrentTrack(track);
                        setIsPlaying(true);
                      }
                    }}
                    onDownload={() => handleDownload(track)}
                  />
                ))}
              </div>
            </section>
          </div>
        );
      case 'trending':
        return (
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">Trending Music</h3>
            <p className="text-muted-foreground">The most played tracks on SHEHU AUDIO MARK right now.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {tracks.map((track) => (
                <AudioCard 
                  key={track.id} 
                  track={track} 
                  isActive={currentTrack?.id === track.id}
                  onPlay={() => {
                    setCurrentTrack(track);
                    setIsPlaying(true);
                  }}
                  onDownload={() => handleDownload(track)}
                />
              ))}
            </div>
          </div>
        );
      case 'playlists':
        return (
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">Your Playlists</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {['Chill Vibes', 'Workout Mix', 'Late Night Drive', 'Focus Mode'].map((name, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-square rounded-2xl bg-secondary flex items-center justify-center mb-3 overflow-hidden">
                    <img src={`https://picsum.photos/seed/playlist-${i}/400/400`} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h4 className="font-bold group-hover:text-primary transition-colors">{name}</h4>
                  <p className="text-xs text-muted-foreground">Playlist • 24 songs</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'artists':
        return (
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">Top Artists</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {['The Weeknd', 'Dua Lipa', 'Glass Animals', 'M83', 'Justin Bieber', 'The Kid LAROI'].map((name, i) => (
                <div key={i} className="flex flex-col items-center gap-3 group cursor-pointer">
                  <div className="w-full aspect-square rounded-full overflow-hidden shadow-xl border-2 border-transparent group-hover:border-primary transition-all">
                    <img src={`https://picsum.photos/seed/artist-${i}/400/400`} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h4 className="font-bold text-center group-hover:text-primary transition-colors">{name}</h4>
                </div>
              ))}
            </div>
          </div>
        );
      case 'recent':
        return (
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">Recently Played</h3>
            <div className="space-y-1">
              {tracks.slice(0, 10).map((track, index) => (
                <TrackListItem 
                  key={track.id} 
                  track={track} 
                  index={index + 1}
                  isActive={currentTrack?.id === track.id}
                  isPlaying={isPlaying && currentTrack?.id === track.id}
                  onPlay={() => {
                    setCurrentTrack(track);
                    setIsPlaying(true);
                  }}
                  onDownload={() => handleDownload(track)}
                />
              ))}
            </div>
          </div>
        );
      case 'favorites':
        return (
          <div className="space-y-6 flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Heart size={40} className="text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold">No Favorites Yet</h3>
            <p className="text-muted-foreground max-w-xs">Start liking your favorite tracks to see them here.</p>
            <Button className="mt-6 rounded-full px-8" onClick={() => setCurrentView('home')}>Discover Music</Button>
          </div>
        );
      case 'downloads':
        return (
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">Your Downloads</h3>
            <div className="bg-secondary/20 rounded-2xl p-8 text-center border border-dashed border-border">
              <Download size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">You haven't downloaded any tracks yet.</p>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-10">
            <div className="relative h-64 rounded-3xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/profile-bg/1200/400?blur=10" 
                alt="Profile Background" 
                className="w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <div className="absolute bottom-8 left-8 flex items-end gap-6">
                <div className="w-32 h-32 rounded-full border-4 border-background overflow-hidden bg-secondary shadow-2xl">
                  <img src="https://picsum.photos/seed/shehu-avatar/400/400" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="mb-2">
                  <h2 className="text-4xl font-black tracking-tighter">Mohammed Shehu</h2>
                  <p className="text-muted-foreground">mohammedshehu985@gmail.com</p>
                </div>
              </div>
              <div className="absolute bottom-8 right-8 flex gap-3">
                <Button variant="outline" className="rounded-full">Edit Profile</Button>
                <Button className="rounded-full bg-primary text-primary-foreground">Share Profile</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                <section>
                  <h3 className="text-xl font-bold mb-4">Your Top Tracks</h3>
                  <div className="space-y-1">
                    {tracks.slice(0, 5).map((track, i) => (
                      <TrackListItem 
                        key={track.id} 
                        track={track} 
                        index={i + 1} 
                        isActive={currentTrack?.id === track.id}
                        isPlaying={isPlaying && currentTrack?.id === track.id}
                        onPlay={() => {
                          setCurrentTrack(track);
                          setIsPlaying(true);
                        }}
                        onDownload={() => handleDownload(track)}
                      />
                    ))}
                  </div>
                </section>
              </div>

              <div className="space-y-6">
                <div className="bg-secondary/30 rounded-2xl p-6 border border-border">
                  <h3 className="font-bold mb-4">Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background/50 p-3 rounded-xl text-center">
                      <p className="text-2xl font-black text-primary">1.2k</p>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Followers</p>
                    </div>
                    <div className="bg-background/50 p-3 rounded-xl text-center">
                      <p className="text-2xl font-black text-primary">482</p>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Following</p>
                    </div>
                    <div className="bg-background/50 p-3 rounded-xl text-center">
                      <p className="text-2xl font-black text-primary">12</p>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Playlists</p>
                    </div>
                    <div className="bg-background/50 p-3 rounded-xl text-center">
                      <p className="text-2xl font-black text-primary">85</p>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Tracks</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
                  <h3 className="font-bold text-primary mb-2">Premium Member</h3>
                  <p className="text-xs text-muted-foreground mb-4">You have active access to all premium features including high-quality streaming and offline downloads.</p>
                  <Button variant="outline" className="w-full rounded-full border-primary/30 text-primary hover:bg-primary/10">Manage Subscription</Button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <h3 className="text-3xl font-bold tracking-tight">Settings</h3>
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Account</h4>
                <div className="bg-secondary/30 rounded-2xl p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Email Address</p>
                      <p className="text-xs text-muted-foreground">mohammedshehu985@gmail.com</p>
                    </div>
                    <Button variant="ghost" size="sm">Change</Button>
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Password</p>
                      <p className="text-xs text-muted-foreground">Last changed 3 months ago</p>
                    </div>
                    <Button variant="ghost" size="sm">Update</Button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Playback</h4>
                <div className="bg-secondary/30 rounded-2xl p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Audio Quality</p>
                    <Badge variant="secondary">High (320kbps)</Badge>
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Auto-play next track</p>
                    <div className="w-10 h-5 bg-primary rounded-full relative">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="w-72 border-r border-border bg-card flex flex-col z-50"
          >
            <div className="p-6 flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Music2 className="text-primary-foreground w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tighter">SHEHU AUDIO MARK</h1>
            </div>

            <ScrollArea className="flex-1 px-4">
              <div className="space-y-6 py-4">
                <div className="space-y-1">
                  <h2 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Menu</h2>
                  <SidebarItem icon={<Home size={20} />} label="Home" active={currentView === 'home'} onClick={() => setCurrentView('home')} />
                  <SidebarItem icon={<TrendingUp size={20} />} label="Trending" active={currentView === 'trending'} onClick={() => setCurrentView('trending')} />
                  <SidebarItem icon={<ListMusic size={20} />} label="Playlists" active={currentView === 'playlists'} onClick={() => setCurrentView('playlists')} />
                  <SidebarItem icon={<Mic2 size={20} />} label="Artists" active={currentView === 'artists'} onClick={() => setCurrentView('artists')} />
                </div>

                <div className="space-y-1">
                  <h2 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Library</h2>
                  <SidebarItem icon={<Clock size={20} />} label="Recently Played" active={currentView === 'recent'} onClick={() => setCurrentView('recent')} />
                  <SidebarItem icon={<Heart size={20} />} label="Favorites" active={currentView === 'favorites'} onClick={() => setCurrentView('favorites')} />
                  <SidebarItem icon={<Download size={20} />} label="Downloads" active={currentView === 'downloads'} onClick={() => setCurrentView('downloads')} />
                </div>

                <div className="space-y-1">
                  <h2 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Discover</h2>
                  <SidebarItem icon={<Radio size={20} />} label="Radio" active={currentView === 'radio'} onClick={() => setCurrentView('radio')} />
                  <SidebarItem icon={<Music2 size={20} />} label="Genres" active={currentView === 'genres'} onClick={() => setCurrentView('genres')} />
                </div>
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-border">
              <div 
                className={cn(
                  "rounded-xl p-4 flex items-center gap-3 cursor-pointer transition-all duration-200",
                  currentView === 'profile' ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-secondary/50 hover:bg-secondary"
                )}
                onClick={() => setCurrentView('profile')}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold overflow-hidden",
                  currentView === 'profile' ? "bg-white/20" : "bg-primary/20 text-primary"
                )}>
                  <img src="https://picsum.photos/seed/shehu-avatar/400/400" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Mohammed Shehu</p>
                  <p className={cn(
                    "text-xs truncate",
                    currentView === 'profile' ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>Premium Plan</p>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden"
            >
              <Menu size={24} />
            </Button>
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
              <Input 
                placeholder="Search for songs, artists, or albums..." 
                className="pl-10 bg-secondary/50 border-none focus-visible:ring-1 focus-visible:ring-primary h-11 rounded-full w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-4">
            <Button variant="outline" className="rounded-full hidden sm:flex" onClick={() => setIsUploadModalOpen(true)}>Upload Music</Button>
            <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">Go Premium</Button>
          </div>
        </header>

        {/* Content Area */}
        <ScrollArea className="flex-1">
          <div className="p-8 pb-32">
            {renderContent()}
          </div>
        </ScrollArea>

        {/* Upload Modal */}
        <AnimatePresence>
          {isUploadModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setIsUploadModalOpen(false)}
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-lg bg-card border border-border rounded-3xl p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">Upload Music</h3>
                  <Button variant="ghost" size="icon" onClick={() => setIsUploadModalOpen(false)}>
                    <X size={24} />
                  </Button>
                </div>
                <form className="space-y-4" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  handleUpload({
                    title: formData.get('title') as string,
                    artist: formData.get('artist') as string,
                    genre: formData.get('genre') as string,
                    duration: '3:30', // Mock duration
                    coverUrl: `https://picsum.photos/seed/${Math.random()}/400/400`,
                    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Mock audio
                  });
                }}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Song Title</label>
                    <Input name="title" placeholder="Enter song title" required className="bg-secondary/50 border-none h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Artist Name</label>
                    <Input name="artist" placeholder="Enter artist name" required className="bg-secondary/50 border-none h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Genre</label>
                    <Input name="genre" placeholder="e.g. Pop, R&B, Hip Hop" required className="bg-secondary/50 border-none h-12 rounded-xl" />
                  </div>
                  <div className="pt-4">
                    <Button type="submit" className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg">
                      Upload to SHEHU AUDIO MARK
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Audio Player */}
        <AnimatePresence>
          {currentTrack && (
            <motion.footer
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              className="fixed bottom-0 left-0 right-0 h-24 bg-card/95 backdrop-blur-xl border-t border-border px-4 md:px-8 flex items-center justify-between z-50"
            >
              <div className="flex items-center gap-4 w-1/3 min-w-0">
                <div className="relative group">
                  <img 
                    src={currentTrack.coverUrl} 
                    alt={currentTrack.title} 
                    className="w-14 h-14 rounded-lg object-cover shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                    <Music2 className="text-white w-5 h-5" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold truncate hover:text-primary cursor-pointer transition-colors">{currentTrack.title}</h4>
                  <p className="text-xs text-muted-foreground truncate hover:text-foreground cursor-pointer transition-colors">{currentTrack.artist}</p>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary transition-colors">
                  <Heart size={18} />
                </Button>
              </div>

              <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
                <div className="flex items-center gap-6">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" onClick={prevTrack}>
                    <SkipBack size={22} fill="currentColor" />
                  </Button>
                  <Button 
                    size="icon" 
                    className="w-12 h-12 rounded-full bg-primary text-primary-foreground hover:scale-105 transition-transform"
                    onClick={togglePlay}
                  >
                    {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" onClick={nextTrack}>
                    <SkipForward size={22} fill="currentColor" />
                  </Button>
                </div>
                <div className="w-full flex items-center gap-3">
                  <span className="text-[10px] font-mono text-muted-foreground w-10 text-right">
                    {formatTime(audioRef.current?.currentTime || 0)}
                  </span>
                  <Slider 
                    value={[progress]} 
                    max={100} 
                    step={0.1} 
                    onValueChange={handleSeek}
                    className="flex-1"
                  />
                  <span className="text-[10px] font-mono text-muted-foreground w-10">
                    {currentTrack.duration}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 w-1/3">
                <div className="flex items-center gap-2 w-32 group">
                  <Volume2 size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <Slider 
                    value={[volume]} 
                    max={100} 
                    onValueChange={(v) => {
                      setVolume(v[0]);
                      if (audioRef.current) audioRef.current.volume = v[0] / 100;
                    }}
                    className="flex-1"
                  />
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-muted-foreground hover:text-primary"
                  onClick={() => handleDownload(currentTrack)}
                >
                  <Download size={20} />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground")}>
                    <MoreVertical size={20} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                    <DropdownMenuItem className="gap-2">
                      <ListMusic size={16} /> Add to Playlist
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <Mic2 size={16} /> View Artist
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <Radio size={16} /> Go to Radio
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <audio 
                ref={audioRef}
                src={currentTrack.audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={nextTrack}
              />
            </motion.footer>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
        active 
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      )}
    >
      <span className={cn(
        "transition-transform duration-200 group-hover:scale-110",
        active ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
      )}>
        {icon}
      </span>
      {label}
    </button>
  );
}

interface AudioCardProps {
  key?: string | number;
  track: Track;
  isActive: boolean;
  onPlay: () => void;
  onDownload: () => void;
}

function AudioCard({ track, isActive, onPlay, onDownload }: AudioCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={cn(
        "group relative bg-secondary/30 rounded-2xl p-4 transition-all duration-300 border border-transparent hover:border-primary/20 hover:bg-secondary/50",
        isActive && "border-primary/40 bg-secondary/60"
      )}
    >
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4 shadow-xl">
        <img 
          src={track.coverUrl} 
          alt={track.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <Button 
            size="icon" 
            className="w-12 h-12 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform"
            onClick={onPlay}
          >
            <Play size={24} fill="currentColor" className="ml-1" />
          </Button>
        </div>
        {isActive && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-primary text-primary-foreground border-none animate-pulse">Playing</Badge>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h4 className="font-bold truncate group-hover:text-primary transition-colors">{track.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{track.genre}</span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={onDownload}>
            <Download size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <MoreVertical size={16} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

interface TrackListItemProps {
  key?: string | number;
  track: Track;
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: () => void;
  onDownload: () => void;
}

function TrackListItem({ 
  track, 
  index, 
  isActive, 
  isPlaying, 
  onPlay, 
  onDownload 
}: TrackListItemProps) {
  return (
    <div className={cn(
      "group flex items-center gap-4 p-3 rounded-xl transition-all duration-200 hover:bg-secondary/50",
      isActive && "bg-secondary/80"
    )}>
      <div className="w-8 text-center text-sm font-mono text-muted-foreground group-hover:hidden">
        {index}
      </div>
      <div className="w-8 hidden group-hover:flex items-center justify-center">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={onPlay}>
          {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </Button>
      </div>
      
      <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
        <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className={cn("text-sm font-bold truncate", isActive ? "text-primary" : "text-foreground")}>{track.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
      </div>
      
      <div className="hidden md:block w-32 text-xs text-muted-foreground truncate">
        {track.genre}
      </div>
      
      <div className="hidden lg:block w-24 text-xs text-muted-foreground text-right">
        {track.plays} plays
      </div>
      
      <div className="w-16 text-xs text-muted-foreground text-right font-mono">
        {track.duration}
      </div>
      
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={onDownload}>
          <Download size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <MoreVertical size={16} />
        </Button>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

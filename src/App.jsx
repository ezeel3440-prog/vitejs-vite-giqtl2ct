import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Video,
  MessageCircle,
  CheckSquare,
  Star,
  Menu,
  X,
  Smile,
  Coffee,
  BookOpen,
  Send,
  Mic,
  Camera,
  Share2,
  PlayCircle,
  PauseCircle,
  Plus,
  Film,
  Maximize2,
  Filter,
  User,
  ArrowRight,
  Target,
  Moon,
  Trophy,
  Sparkles,
  Zap,
  Settings,
  Lock,
  Palette,
  LogOut,
  Bell,
  KeyRound,
  MicOff,
  CameraOff,
  PhoneOff,
  Monitor,
  AlertCircle,
  Trash2,
  Info,
  Ghost,
  Gamepad2,
  Pin,
  Flame,
  StickyNote,
  Hand,
  Crown,
  AlertTriangle,
  Image as ImageIcon,
  HelpCircle,
  Swords,
  Dna,
  Clock,
  Minus,
  Edit3,
  Paperclip,
  PhoneCall,
  Calendar,
  BarChart2,
  TrendingUp,
  Brain,
  Siren,
  Radio,
  Unlock,
  Loader2,
  Upload,
  MapPin,
} from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  updateDoc,
  onSnapshot,
  addDoc,
  deleteDoc,
  query,
  orderBy,
  getDocs,
  writeBatch,
  increment,
  setDoc,
  getDoc,
} from 'firebase/firestore';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from 'firebase/auth';

// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
  apiKey: 'AIzaSyDxht3p0A7Wm0YMh-bVaTw6DUG_k0lE2NQ',
  authDomain: 'cousinsgoals-56ea1.firebaseapp.com',
  projectId: 'cousinsgoals-56ea1',
  storageBucket: 'cousinsgoals-56ea1.firebasestorage.app',
  messagingSenderId: '895689353160',
  appId: '1:895689353160:web:775501eda914ac885942fd',
  measurementId: 'G-HC78D45JBB',
};

// Firebase Başlatma
const configToUse =
  typeof __firebase_config !== 'undefined'
    ? JSON.parse(__firebase_config)
    : firebaseConfig;
const app = getApps().length > 0 ? getApp() : initializeApp(configToUse);
const auth = getAuth(app);
const db = getFirestore(app);
// Sistem tarafından sağlanan app_id'yi kullan, yoksa varsayılanı al
const appId =
  typeof __app_id !== 'undefined' ? __app_id : 'cousin-goals-v21-themed';

// --- TEMALAR & SABİTLER ---
const THEMES = {
  pink: {
    name: 'Gül Bahçesi',
    id: 'pink',
    main: 'bg-[#FFF0F5]',
    card: 'bg-white',
    sidebar: 'bg-pink-900 text-pink-100',
    accent: 'bg-pink-500',
    text: 'text-pink-900',
    border: 'border-pink-200',
    button: 'bg-pink-500 hover:bg-pink-600 text-white',
    icon: 'text-pink-500',
  },
  dark: {
    name: 'Gece Modu',
    id: 'dark',
    main: 'bg-gray-950',
    card: 'bg-gray-900',
    sidebar: 'bg-black text-gray-300',
    accent: 'bg-indigo-600',
    text: 'text-gray-100',
    border: 'border-gray-800',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    icon: 'text-indigo-400',
  },
  cyber: {
    name: 'Cyberpunk',
    id: 'cyber',
    main: 'bg-[#0f0f1a]',
    card: 'bg-[#1a1a2e]',
    sidebar: 'bg-[#050505] text-yellow-400',
    accent: 'bg-yellow-400',
    text: 'text-yellow-400',
    border: 'border-yellow-400/30',
    button: 'bg-yellow-400 hover:bg-yellow-500 text-black font-black',
    icon: 'text-yellow-400',
  },
  ocean: {
    name: 'Okyanus',
    id: 'ocean',
    main: 'bg-cyan-50',
    card: 'bg-white',
    sidebar: 'bg-cyan-900 text-cyan-100',
    accent: 'bg-cyan-600',
    text: 'text-cyan-900',
    border: 'border-cyan-200',
    button: 'bg-cyan-600 hover:bg-cyan-700 text-white',
    icon: 'text-cyan-600',
  },
  forest: {
    name: 'Orman',
    id: 'forest',
    main: 'bg-emerald-50',
    card: 'bg-white',
    sidebar: 'bg-emerald-900 text-emerald-100',
    accent: 'bg-emerald-600',
    text: 'text-emerald-900',
    border: 'border-emerald-200',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    icon: 'text-emerald-600',
  },
};

const TAB_NAMES = {
  dashboard: 'Odasında 🏠',
  video: 'Görüntülü Sohbet 📹',
  cinema: 'Sinema Odasında 🍿',
  chat: 'Sohbette 💬',
  planner: 'Müfredat Planlıyor 📋',
  my_tracker: 'Programına Bakıyor 🗓️',
  cousin_tracker: 'Senin Programını İnceliyor 👀',
  social: 'Sosyal Hub / Depoda 👻',
};

// --- YARDIMCI FONKSİYONLAR ---
const YKS_DATE = new Date('2026-06-20T10:15:00');
const getTimeUntilYKS = () => {
  const now = new Date();
  const diff = YKS_DATE - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  return { days, hours };
};

const playSound = (type) => {
  const sounds = {
    success:
      'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
    pop: 'https://assets.mixkit.co/active_storage/sfx/2578/2578-preview.mp3',
    notification:
      'https://assets.mixkit.co/active_storage/sfx/2344/2344-preview.mp3',
    ring: 'https://assets.mixkit.co/active_storage/sfx/28/28-preview.mp3',
    click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
    poke: 'https://assets.mixkit.co/active_storage/sfx/2865/2865-preview.mp3',
  };
  const audio = new Audio(sounds[type] || sounds.click);
  audio.volume = 0.5;
  audio.play().catch((e) => console.warn('Ses izni yok:', e));
};

const generateGeminiResponse = async (prompt) => {
  const apiKey = localStorage.getItem('cg_api_key');
  if (!apiKey) return '⚠️ API Anahtarı eksik! Ayarlardan ekleyin.';
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Hata oluştu.';
  } catch (error) {
    return 'Bağlantı hatası.';
  }
};

// --- TAM MÜFREDAT (KISALTILMIŞ GÖRÜNÜM) ---
const FULL_CURRICULUM = [
  {
    id: 'tyt_mat_1',
    type: 'TYT',
    category: 'Matematik',
    name: 'Temel Kavramlar',
  },
  {
    id: 'tyt_mat_2',
    type: 'TYT',
    category: 'Matematik',
    name: 'Sayı Basamakları',
  },
  {
    id: 'tyt_mat_3',
    type: 'TYT',
    category: 'Matematik',
    name: 'Bölme – Bölünebilme',
  },
  { id: 'tyt_mat_4', type: 'TYT', category: 'Matematik', name: 'EBOB – EKOK' },
  {
    id: 'tyt_mat_5',
    type: 'TYT',
    category: 'Matematik',
    name: 'Rasyonel Sayılar',
  },
  {
    id: 'tyt_mat_6',
    type: 'TYT',
    category: 'Matematik',
    name: 'Basit Eşitsizlikler',
  },
  { id: 'tyt_mat_7', type: 'TYT', category: 'Matematik', name: 'Mutlak Değer' },
  { id: 'tyt_mat_8', type: 'TYT', category: 'Matematik', name: 'Üslü Sayılar' },
  {
    id: 'tyt_mat_9',
    type: 'TYT',
    category: 'Matematik',
    name: 'Köklü Sayılar',
  },
  {
    id: 'tyt_mat_10',
    type: 'TYT',
    category: 'Matematik',
    name: 'Çarpanlara Ayırma',
  },
  {
    id: 'tyt_mat_11',
    type: 'TYT',
    category: 'Matematik',
    name: 'Oran – Orantı',
  },
  {
    id: 'tyt_mat_12',
    type: 'TYT',
    category: 'Matematik',
    name: 'Denklem Çözme',
  },
  {
    id: 'tyt_mat_13',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Sayı',
  },
  {
    id: 'tyt_mat_14',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Kesir',
  },
  {
    id: 'tyt_mat_15',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Yaş',
  },
  {
    id: 'tyt_mat_16',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Hareket',
  },
  {
    id: 'tyt_mat_17',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: İşçi',
  },
  {
    id: 'tyt_mat_18',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Yüzde',
  },
  {
    id: 'tyt_mat_19',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Kar – Zarar',
  },
  {
    id: 'tyt_mat_20',
    type: 'TYT',
    category: 'Matematik',
    name: 'Problemler: Karışım',
  },
  { id: 'tyt_mat_21', type: 'TYT', category: 'Matematik', name: 'Kümeler' },
  {
    id: 'tyt_mat_22',
    type: 'TYT',
    category: 'Matematik',
    name: 'Fonksiyonlar',
  },
  { id: 'tyt_mat_23', type: 'TYT', category: 'Matematik', name: 'Permütasyon' },
  { id: 'tyt_mat_24', type: 'TYT', category: 'Matematik', name: 'Kombinasyon' },
  { id: 'tyt_mat_25', type: 'TYT', category: 'Matematik', name: 'Olasılık' },
  {
    id: 'tyt_mat_26',
    type: 'TYT',
    category: 'Matematik',
    name: 'Veri – İstatistik',
  },
  {
    id: 'tyt_geo_1',
    type: 'TYT',
    category: 'Geometri',
    name: 'Doğruda Açılar',
  },
  { id: 'tyt_geo_2', type: 'TYT', category: 'Geometri', name: 'Üçgenler' },
  { id: 'tyt_geo_3', type: 'TYT', category: 'Geometri', name: 'Çokgenler' },
  { id: 'tyt_geo_4', type: 'TYT', category: 'Geometri', name: 'Dörtgenler' },
  {
    id: 'tyt_geo_5',
    type: 'TYT',
    category: 'Geometri',
    name: 'Çember – Daire',
  },
  {
    id: 'tyt_geo_6',
    type: 'TYT',
    category: 'Geometri',
    name: 'Analitik Geometri',
  },
  { id: 'tyt_geo_7', type: 'TYT', category: 'Geometri', name: 'Katı Cisimler' },
  { id: 'tyt_tur_1', type: 'TYT', category: 'Türkçe', name: 'Sözcükte Anlam' },
  { id: 'tyt_tur_2', type: 'TYT', category: 'Türkçe', name: 'Cümlede Anlam' },
  { id: 'tyt_tur_3', type: 'TYT', category: 'Türkçe', name: 'Paragraf' },
  { id: 'tyt_tur_4', type: 'TYT', category: 'Türkçe', name: 'Ses Bilgisi' },
  { id: 'tyt_tur_5', type: 'TYT', category: 'Türkçe', name: 'Yazım Kuralları' },
  {
    id: 'tyt_tur_6',
    type: 'TYT',
    category: 'Türkçe',
    name: 'Noktalama İşaretleri',
  },
  { id: 'tyt_tur_7', type: 'TYT', category: 'Türkçe', name: 'Sözcükte Yapı' },
  { id: 'tyt_tur_8', type: 'TYT', category: 'Türkçe', name: 'Sözcük Türleri' },
  { id: 'tyt_tur_9', type: 'TYT', category: 'Türkçe', name: 'Fiiller' },
  {
    id: 'tyt_tur_10',
    type: 'TYT',
    category: 'Türkçe',
    name: 'Cümlenin Ögeleri',
  },
  { id: 'tyt_tur_11', type: 'TYT', category: 'Türkçe', name: 'Cümle Türleri' },
  {
    id: 'tyt_tur_12',
    type: 'TYT',
    category: 'Türkçe',
    name: 'Anlatım Bozuklukları',
  },
  {
    id: 'tyt_fiz_1',
    type: 'TYT',
    category: 'Fizik',
    name: 'Fizik Bilimine Giriş',
  },
  {
    id: 'tyt_fiz_2',
    type: 'TYT',
    category: 'Fizik',
    name: 'Madde ve Özellikleri',
  },
  {
    id: 'tyt_fiz_3',
    type: 'TYT',
    category: 'Fizik',
    name: 'Hareket ve Kuvvet',
  },
  { id: 'tyt_fiz_4', type: 'TYT', category: 'Fizik', name: 'Enerji' },
  { id: 'tyt_fiz_5', type: 'TYT', category: 'Fizik', name: 'Isı – Sıcaklık' },
  { id: 'tyt_fiz_6', type: 'TYT', category: 'Fizik', name: 'Elektrik' },
  { id: 'tyt_fiz_7', type: 'TYT', category: 'Fizik', name: 'Optik' },
  { id: 'tyt_kim_1', type: 'TYT', category: 'Kimya', name: 'Kimya Bilimi' },
  {
    id: 'tyt_kim_2',
    type: 'TYT',
    category: 'Kimya',
    name: 'Atom ve Periyodik Sistem',
  },
  { id: 'tyt_kim_3', type: 'TYT', category: 'Kimya', name: 'Kimyasal Türler' },
  {
    id: 'tyt_kim_4',
    type: 'TYT',
    category: 'Kimya',
    name: 'Kimyasal Tepkimeler',
  },
  { id: 'tyt_kim_5', type: 'TYT', category: 'Kimya', name: 'Asit – Baz – Tuz' },
  { id: 'tyt_kim_6', type: 'TYT', category: 'Kimya', name: 'Karışımlar' },
  { id: 'tyt_kim_7', type: 'TYT', category: 'Kimya', name: 'Kimya Her Yerde' },
  {
    id: 'tyt_biy_1',
    type: 'TYT',
    category: 'Biyoloji',
    name: 'Canlıların Ortak Özellikleri',
  },
  { id: 'tyt_biy_2', type: 'TYT', category: 'Biyoloji', name: 'Hücre' },
  {
    id: 'tyt_biy_3',
    type: 'TYT',
    category: 'Biyoloji',
    name: 'Canlıların Sınıflandırılması',
  },
  { id: 'tyt_biy_4', type: 'TYT', category: 'Biyoloji', name: 'Kalıtım' },
  { id: 'tyt_biy_5', type: 'TYT', category: 'Biyoloji', name: 'Ekosistem' },
  {
    id: 'tyt_tar_1',
    type: 'TYT',
    category: 'Tarih',
    name: 'Tarih Bilimine Giriş',
  },
  {
    id: 'tyt_tar_2',
    type: 'TYT',
    category: 'Tarih',
    name: 'İlk Çağ Uygarlıkları',
  },
  {
    id: 'tyt_tar_3',
    type: 'TYT',
    category: 'Tarih',
    name: 'İslamiyet Öncesi Türkler',
  },
  { id: 'tyt_tar_4', type: 'TYT', category: 'Tarih', name: 'İslam Tarihi' },
  {
    id: 'tyt_tar_5',
    type: 'TYT',
    category: 'Tarih',
    name: 'Türk–İslam Devletleri',
  },
  {
    id: 'tyt_tar_6',
    type: 'TYT',
    category: 'Tarih',
    name: 'Osmanlı Kuruluş – Yükselme',
  },
  {
    id: 'tyt_tar_7',
    type: 'TYT',
    category: 'Tarih',
    name: 'Kültür ve Medeniyet',
  },
  {
    id: 'tyt_cog_1',
    type: 'TYT',
    category: 'Coğrafya',
    name: 'Coğrafyanın Konusu',
  },
  {
    id: 'tyt_cog_2',
    type: 'TYT',
    category: 'Coğrafya',
    name: 'Dünya’nın Şekli ve Hareketleri',
  },
  {
    id: 'tyt_cog_3',
    type: 'TYT',
    category: 'Coğrafya',
    name: 'Harita Bilgisi',
  },
  { id: 'tyt_cog_4', type: 'TYT', category: 'Coğrafya', name: 'İklim' },
  { id: 'tyt_cog_5', type: 'TYT', category: 'Coğrafya', name: 'Yer Şekilleri' },
  {
    id: 'tyt_cog_6',
    type: 'TYT',
    category: 'Coğrafya',
    name: 'Türkiye Coğrafyası',
  },
  {
    id: 'tyt_cog_7',
    type: 'TYT',
    category: 'Coğrafya',
    name: 'Nüfus ve Yerleşme',
  },
  {
    id: 'tyt_cog_8',
    type: 'TYT',
    category: 'Coğrafya',
    name: 'Ekonomi ve Ulaşım',
  },
  {
    id: 'tyt_fel_1',
    type: 'TYT',
    category: 'Felsefe',
    name: 'Felsefenin Konusu',
  },
  {
    id: 'tyt_fel_2',
    type: 'TYT',
    category: 'Felsefe',
    name: 'Bilgi Felsefesi',
  },
  {
    id: 'tyt_fel_3',
    type: 'TYT',
    category: 'Felsefe',
    name: 'Varlık Felsefesi',
  },
  {
    id: 'tyt_fel_4',
    type: 'TYT',
    category: 'Felsefe',
    name: 'Ahlak Felsefesi',
  },
  { id: 'tyt_din_1', type: 'TYT', category: 'Din Kültürü', name: 'İnanç' },
  { id: 'tyt_din_2', type: 'TYT', category: 'Din Kültürü', name: 'İbadet' },
  { id: 'tyt_din_3', type: 'TYT', category: 'Din Kültürü', name: 'Ahlak' },
  {
    id: 'tyt_din_4',
    type: 'TYT',
    category: 'Din Kültürü',
    name: 'Hz. Muhammed',
  },
  {
    id: 'tyt_din_5',
    type: 'TYT',
    category: 'Din Kültürü',
    name: 'Kur’an ve Yorumu',
  },
  { id: 'ayt_mat_1', type: 'AYT', category: 'Matematik', name: 'Fonksiyonlar' },
  { id: 'ayt_mat_2', type: 'AYT', category: 'Matematik', name: 'Polinomlar' },
  {
    id: 'ayt_mat_3',
    type: 'AYT',
    category: 'Matematik',
    name: 'Dereceden Denklemler',
  },
  {
    id: 'ayt_mat_4',
    type: 'AYT',
    category: 'Matematik',
    name: 'Permütasyon – Kombinasyon – Olasılık',
  },
  { id: 'ayt_mat_5', type: 'AYT', category: 'Matematik', name: 'Binom' },
  { id: 'ayt_mat_6', type: 'AYT', category: 'Matematik', name: 'Trigonometri' },
  { id: 'ayt_mat_7', type: 'AYT', category: 'Matematik', name: 'Logaritma' },
  { id: 'ayt_mat_8', type: 'AYT', category: 'Matematik', name: 'Diziler' },
  { id: 'ayt_mat_9', type: 'AYT', category: 'Matematik', name: 'Limit' },
  { id: 'ayt_mat_10', type: 'AYT', category: 'Matematik', name: 'Türev' },
  { id: 'ayt_mat_11', type: 'AYT', category: 'Matematik', name: 'İntegral' },
  { id: 'ayt_geo_1', type: 'AYT', category: 'Geometri', name: 'Vektörler' },
  {
    id: 'ayt_geo_2',
    type: 'AYT',
    category: 'Geometri',
    name: 'Analitik Geometri',
  },
  {
    id: 'ayt_geo_3',
    type: 'AYT',
    category: 'Geometri',
    name: 'Çemberin Analitiği',
  },
  { id: 'ayt_geo_4', type: 'AYT', category: 'Geometri', name: 'Dönüşümler' },
  { id: 'ayt_geo_5', type: 'AYT', category: 'Geometri', name: 'Uzay Geometri' },
  { id: 'ayt_edb_1', type: 'AYT', category: 'Edebiyat', name: 'Anlam Bilgisi' },
  { id: 'ayt_edb_2', type: 'AYT', category: 'Edebiyat', name: 'Şiir Bilgisi' },
  {
    id: 'ayt_edb_3',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Edebi Sanatlar',
  },
  {
    id: 'ayt_edb_4',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'İslamiyet Öncesi Türk Edb.',
  },
  {
    id: 'ayt_edb_5',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Halk Edebiyatı',
  },
  {
    id: 'ayt_edb_6',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Divan Edebiyatı',
  },
  {
    id: 'ayt_edb_7',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Tanzimat Edebiyatı',
  },
  {
    id: 'ayt_edb_8',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Servet-i Fünun',
  },
  { id: 'ayt_edb_9', type: 'AYT', category: 'Edebiyat', name: 'Fecr-i Ati' },
  {
    id: 'ayt_edb_10',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Milli Edebiyat',
  },
  {
    id: 'ayt_edb_11',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Cumhuriyet Dönemi',
  },
  {
    id: 'ayt_edb_12',
    type: 'AYT',
    category: 'Edebiyat',
    name: 'Dünya Edebiyatı',
  },
  {
    id: 'ayt_tar_1',
    type: 'AYT',
    category: 'Tarih',
    name: 'Osmanlı Devleti (17–20. yy)',
  },
  { id: 'ayt_tar_2', type: 'AYT', category: 'Tarih', name: 'Islahatlar' },
  { id: 'ayt_tar_3', type: 'AYT', category: 'Tarih', name: 'Kurtuluş Savaşı' },
  {
    id: 'ayt_tar_4',
    type: 'AYT',
    category: 'Tarih',
    name: 'Atatürk İlke ve İnkılapları',
  },
  {
    id: 'ayt_tar_5',
    type: 'AYT',
    category: 'Tarih',
    name: 'Türk Dış Politikası',
  },
  {
    id: 'ayt_tar_6',
    type: 'AYT',
    category: 'Tarih',
    name: 'Çağdaş Türk ve Dünya Tarihi',
  },
  {
    id: 'ayt_cog_1',
    type: 'AYT',
    category: 'Coğrafya',
    name: 'Türkiye Fiziki Coğrafyası',
  },
  {
    id: 'ayt_cog_2',
    type: 'AYT',
    category: 'Coğrafya',
    name: 'Türkiye Beşeri Coğrafyası',
  },
  {
    id: 'ayt_cog_3',
    type: 'AYT',
    category: 'Coğrafya',
    name: 'Türkiye Ekonomik Coğrafyası',
  },
  { id: 'ayt_cog_4', type: 'AYT', category: 'Coğrafya', name: 'Bölgeler' },
  {
    id: 'ayt_cog_5',
    type: 'AYT',
    category: 'Coğrafya',
    name: 'Küresel Ticaret',
  },
  { id: 'ayt_cog_6', type: 'AYT', category: 'Coğrafya', name: 'Doğal Afetler' },
  { id: 'ayt_fiz_1', type: 'AYT', category: 'Fizik', name: 'Vektörler' },
  { id: 'ayt_fiz_2', type: 'AYT', category: 'Fizik', name: 'Kuvvet – Hareket' },
  {
    id: 'ayt_fiz_3',
    type: 'AYT',
    category: 'Fizik',
    name: 'Elektrik ve Manyetizma',
  },
  { id: 'ayt_fiz_4', type: 'AYT', category: 'Fizik', name: 'Dalgalar' },
  { id: 'ayt_fiz_5', type: 'AYT', category: 'Fizik', name: 'Modern Fizik' },
  {
    id: 'ayt_kim_1',
    type: 'AYT',
    category: 'Kimya',
    name: 'Kimyasal Hesaplamalar',
  },
  { id: 'ayt_kim_2', type: 'AYT', category: 'Kimya', name: 'Gazlar' },
  { id: 'ayt_kim_3', type: 'AYT', category: 'Kimya', name: 'Sıvı Çözeltiler' },
  { id: 'ayt_kim_4', type: 'AYT', category: 'Kimya', name: 'Tepkime Hızı' },
  { id: 'ayt_kim_5', type: 'AYT', category: 'Kimya', name: 'Kimyasal Denge' },
  { id: 'ayt_kim_6', type: 'AYT', category: 'Kimya', name: 'Elektrokimya' },
  { id: 'ayt_kim_7', type: 'AYT', category: 'Kimya', name: 'Organik Kimya' },
  {
    id: 'ayt_biy_1',
    type: 'AYT',
    category: 'Biyoloji',
    name: 'Hücre Bölünmeleri',
  },
  {
    id: 'ayt_biy_2',
    type: 'AYT',
    category: 'Biyoloji',
    name: 'Fotosentez – Solunum',
  },
  {
    id: 'ayt_biy_3',
    type: 'AYT',
    category: 'Biyoloji',
    name: 'İnsan Fizyolojisi',
  },
  { id: 'ayt_biy_4', type: 'AYT', category: 'Biyoloji', name: 'Genetik' },
  { id: 'ayt_biy_5', type: 'AYT', category: 'Biyoloji', name: 'Evrim' },
  { id: 'ayt_biy_6', type: 'AYT', category: 'Biyoloji', name: 'Ekoloji' },
];

// --- GECE MODU KONTROLÜ ---
const useNightWatchers = () => {
  const [isNightMode, setIsNightMode] = useState(false);
  useEffect(() => {
    const check = () => {
      const h = new Date().getHours();
      setIsNightMode(h >= 0 && h < 4);
    };
    check();
    const i = setInterval(check, 60000);
    return () => clearInterval(i);
  }, []);
  return isNightMode;
};

// --- BİLEŞENLER (HOISTED) ---

const CousinStatus = ({ peerUser, currentTheme }) => {
  return (
    <div
      className={`p-4 rounded-2xl border mt-4 flex items-center gap-3 ${currentTheme.card} ${currentTheme.border} transition-all`}
    >
      <div className="relative">
        <span className="text-2xl">{peerUser.avatar}</span>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-black rounded-full animate-pulse"></div>
      </div>
      <div>
        <p
          className={`text-[10px] uppercase font-black opacity-60 ${currentTheme.text}`}
        >
          {peerUser.name} ŞU AN:
        </p>
        <p className={`text-xs font-bold ${currentTheme.text}`}>
          {TAB_NAMES[peerUser.lastSeenTab] || 'Odasında 🏠'}
        </p>
      </div>
    </div>
  );
};

const VirtualRoom = ({
  users,
  currentUserKey,
  onPoke,
  onUpdateStatus,
  currentTheme,
}) => {
  const otherUserKey = currentUserKey === 'ikra' ? 'ezel' : 'ikra';
  const me = users[currentUserKey];
  const other = users[otherUserKey];

  useEffect(() => {
    if (me?.lastPoked && Date.now() - me.lastPoked < 3000) {
      playSound('poke');
      alert('DÜRTÜLDÜN! 😡');
    }
  }, [me?.lastPoked]);

  const renderAvatar = (user, isMe) => (
    <div
      className={`relative flex flex-col items-center justify-center p-4 rounded-3xl border-2 w-full transition-all ${
        user?.status === 'focus'
          ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]'
          : currentTheme.border
      } ${currentTheme.card}`}
    >
      <div className="text-5xl mb-2 transform hover:scale-110 transition-transform cursor-pointer drop-shadow-2xl">
        {user?.avatar}
      </div>
      <div className="px-3 py-1 rounded-xl text-center mb-2 bg-black/5">
        <h3 className={`font-bold text-sm ${currentTheme.text}`}>
          {user?.name}
        </h3>
      </div>
      <div
        className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
          user?.status === 'focus'
            ? 'bg-red-500 text-white'
            : 'bg-green-500 text-white'
        }`}
      >
        {user?.status === 'focus'
          ? 'ODAKTA'
          : user?.status === 'break'
          ? 'MOLADA'
          : 'BOŞTA'}
      </div>
      {!isMe ? (
        <button
          onClick={onPoke}
          className={`mt-3 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 border transition-transform active:scale-95 ${currentTheme.button} ${currentTheme.border}`}
        >
          <Hand size={12} /> DÜRT
        </button>
      ) : (
        <div className="flex gap-1 mt-3">
          <button
            onClick={() => onUpdateStatus('focus')}
            className="p-1.5 bg-red-500 rounded-lg text-white hover:opacity-80"
            title="Odak"
          >
            <Zap size={12} />
          </button>
          <button
            onClick={() => onUpdateStatus('break')}
            className="p-1.5 bg-green-500 rounded-lg text-white hover:opacity-80"
            title="Mola"
          >
            <Coffee size={12} />
          </button>
        </div>
      )}
    </div>
  );
  return (
    <div
      className="rounded-[2.5rem] p-6 shadow-xl border-4 flex gap-4 transition-all"
      style={{ borderColor: currentTheme.border?.split('-')[1] }}
    >
      {renderAvatar(me, true)}
      {renderAvatar(other, false)}
    </div>
  );
};

const Pomodoro = ({
  isRunning,
  setIsRunning,
  currentUserKey,
  updateStudyTime,
  currentTheme,
}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            playSound('success');
            return 25 * 60;
          }
          return prev - 1;
        });

        if (timeLeft % 60 === 0 && timeLeft !== 25 * 60) {
          updateStudyTime(1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, currentUserKey, updateStudyTime]);

  return (
    <div
      className={`p-6 rounded-3xl border-2 shadow-sm flex flex-col items-center justify-center h-full ${currentTheme.card} ${currentTheme.border}`}
    >
      <div
        className={`text-6xl font-black font-mono mb-2 ${currentTheme.text}`}
      >
        {Math.floor(timeLeft / 60)}:{timeLeft % 60 < 10 ? '0' : ''}
        {timeLeft % 60}
      </div>
      <p
        className={`text-xs font-bold mb-4 tracking-widest uppercase opacity-70 ${currentTheme.text}`}
      >
        {isRunning ? '🔥 ODAKLANMA' : 'HAZIR MISIN?'}
      </p>
      <button
        onClick={() => {
          setIsRunning(!isRunning);
          playSound(isRunning ? 'click' : 'success');
        }}
        className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 mx-auto ${currentTheme.button}`}
      >
        {isRunning ? (
          <>
            <PauseCircle /> Durdur
          </>
        ) : (
          <>
            <PlayCircle /> Başla
          </>
        )}
      </button>
    </div>
  );
};

const StickyWall = ({ notes, onAddNote, onDeleteNote, currentTheme }) => {
  const [newNote, setNewNote] = useState('');
  return (
    <div
      className={`p-6 rounded-[2rem] border-4 shadow-xl ${currentTheme.card} ${currentTheme.border}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3
          className={`font-black text-2xl flex items-center gap-2 ${currentTheme.text}`}
        >
          <StickyNote /> Bizim Duvar
        </h3>
        <div className="flex gap-2">
          <input
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Not..."
            className="px-3 py-1 rounded-lg text-sm border-2 outline-none"
            onKeyDown={(e) =>
              e.key === 'Enter' && (onAddNote(newNote, 'add'), setNewNote(''))
            }
          />
          <button
            onClick={() => {
              onAddNote(newNote, 'add');
              setNewNote('');
            }}
            className={`p-2 rounded-lg ${currentTheme.button}`}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-yellow-100 p-4 rounded-xl shadow-md relative group h-32 flex flex-col justify-between transform rotate-1 hover:rotate-0 transition-transform"
          >
            <Pin size={16} className="text-gray-500 absolute -top-2 left-1/2" />
            <p className="font-bold text-gray-800 text-sm">{note.text}</p>
            <div className="flex justify-between items-end">
              <span className="text-[10px] text-gray-500">{note.author}</span>
              <button
                onClick={() => onDeleteNote(note.id, 'delete')}
                className="opacity-0 group-hover:opacity-100 text-red-500"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SettingsModal = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  themeColor,
  onUpdateTheme,
  onResetData,
  setWallpaper,
}) => {
  const [activeTab, setActiveTab] = useState('account');
  const [passwordInput, setPasswordInput] = useState(user?.password || '');
  const [apiKey, setApiKey] = useState(
    localStorage.getItem('cg_api_key') || ''
  );

  const handleWallpaperChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result;
        setWallpaper(dataUrl);
        localStorage.setItem('cg_wallpaper', dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen || !user) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-in fade-in">
      <div className="bg-white rounded-3xl w-full max-w-4xl h-[600px] shadow-2xl flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-64 bg-gray-50 border-r p-6">
          <h2 className="font-black text-2xl mb-8 flex items-center gap-2">
            <Settings className="text-pink-500" /> Ayarlar
          </h2>
          <nav className="space-y-2">
            {['account', 'appearance', 'privacy', 'danger'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left p-3 rounded-xl font-bold capitalize ${
                  activeTab === tab
                    ? 'bg-black text-white'
                    : 'text-gray-500 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex-1 p-8 overflow-y-auto relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200"
          >
            <X size={20} />
          </button>
          {activeTab === 'account' && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Hesap</h3>
              <input
                value={user.name}
                onChange={(e) => onUpdateUser({ name: e.target.value })}
                className="w-full p-3 rounded-xl border bg-gray-50"
                placeholder="İsim"
              />
              <input
                value={user.target}
                onChange={(e) => onUpdateUser({ target: e.target.value })}
                className="w-full p-3 rounded-xl border bg-gray-50"
                placeholder="Hedef"
              />
            </div>
          )}
          {activeTab === 'appearance' && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Tema</h3>
              <div className="flex gap-4 flex-wrap">
                {[
                  { id: 'pink', color: '#ec4899' },
                  { id: 'blue', color: '#3b82f6' },
                  { id: 'green', color: '#22c55e' },
                  { id: 'purple', color: '#a855f7' },
                  { id: 'orange', color: '#f97316' },
                  { id: 'dark', color: '#111827' },
                  { id: 'cyber', color: '#facc15' },
                  { id: 'ocean', color: '#06b6d4' },
                  { id: 'forest', color: '#059669' },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => onUpdateTheme(c.id)}
                    className={`w-12 h-12 rounded-full border-4 ${
                      themeColor === c.id
                        ? 'border-gray-800'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c.color }}
                    title={c.id}
                  />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <h3 className="text-lg font-bold mb-2">Duvar Kağıdı</h3>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleWallpaperChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
                />
                <button
                  onClick={() => {
                    setWallpaper(null);
                    localStorage.removeItem('cg_wallpaper');
                  }}
                  className="mt-2 text-xs text-red-500 font-bold underline"
                >
                  Duvar Kağıdını Kaldır
                </button>
              </div>
            </div>
          )}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-xl">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Şifre
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="flex-1 p-3 rounded-xl border"
                  />
                  <button
                    onClick={() => {
                      onUpdateUser({ password: passwordInput });
                      alert('Kaydedildi!');
                    }}
                    className="bg-black text-white px-4 rounded-xl font-bold"
                  >
                    Kaydet
                  </button>
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <label className="block text-sm font-bold text-blue-800 mb-2">
                  API Key
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="flex-1 p-3 rounded-xl border border-blue-200"
                  />
                  <button
                    onClick={() => {
                      localStorage.setItem('cg_api_key', apiKey);
                      alert('Kaydedildi!');
                    }}
                    className="bg-blue-600 text-white px-4 rounded-xl font-bold"
                  >
                    Kaydet
                  </button>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'danger' && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-red-600">Sıfırlama</h3>
              <button
                onClick={onResetData}
                className="w-full bg-red-100 text-red-600 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-200"
              >
                <Trash2 /> Fabrika Ayarlarına Dön
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LoginScreen = ({ onLogin, users }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const user = users[selectedUser];
    if (user.password && user.password !== password) {
      alert('Hatalı Şifre!');
    } else {
      onLogin(selectedUser);
    }
  };

  if (!selectedUser)
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
        <div className="grid grid-cols-2 gap-8 z-10 w-full max-w-2xl">
          {Object.entries(users).map(([key, u]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedUser(key);
                playSound('click');
              }}
              className="bg-gray-900 border-2 border-gray-800 hover:border-pink-500 rounded-3xl p-6"
            >
              <div className="text-6xl mb-4">{u.avatar}</div>
              <h2 className="text-2xl font-bold text-white">{u.name}</h2>
            </button>
          ))}
        </div>
      </div>
    );
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl w-full max-w-md animate-in zoom-in">
        <button
          onClick={() => setSelectedUser(null)}
          className="text-sm font-bold text-gray-400 mb-6"
        >
          ← Geri
        </button>
        <h2 className="text-3xl font-black mb-2">
          Selam, {users[selectedUser].name}!
        </h2>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-gray-100 p-4 rounded-xl font-bold outline-none mb-4"
          placeholder={
            users[selectedUser].password ? '***' : 'Boş bırakabilirsin'
          }
        />
        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-4 rounded-xl font-bold"
        >
          Giriş Yap
        </button>
      </div>
    </div>
  );
};

const TrialTracker = ({ trials, setTrials }) => {
  const [newNet, setNewNet] = useState('');
  const [examType, setExamType] = useState('TYT');
  const addTrial = () => {
    if (newNet) {
      setTrials(
        {
          net: parseFloat(newNet),
          type: examType,
          date: new Date().toLocaleDateString(),
        },
        'add'
      );
      setNewNet('');
    }
  };
  const myTrials = trials.filter((t) => t.type === examType);
  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-xl border-2 border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-black text-xl">Deneme Deposu</h3>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setExamType('TYT')}
            className={`px-4 py-1 rounded-md text-sm ${
              examType === 'TYT' ? 'bg-white shadow-sm' : ''
            }`}
          >
            TYT
          </button>
          <button
            onClick={() => setExamType('AYT')}
            className={`px-4 py-1 rounded-md text-sm ${
              examType === 'AYT' ? 'bg-white shadow-sm' : ''
            }`}
          >
            AYT
          </button>
        </div>
      </div>
      <div className="h-40 flex items-end gap-2 mb-6 border-b border-gray-200 pb-2 overflow-x-auto">
        {myTrials.map((t) => (
          <div key={t.id} className="flex flex-col items-center">
            <div
              className="bg-purple-500 w-8 rounded-t-lg"
              style={{ height: `${(t.net / 120) * 100}%` }}
            ></div>
            <span className="text-[10px] font-bold">{t.net}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Net"
          value={newNet}
          onChange={(e) => setNewNet(e.target.value)}
          className="flex-1 bg-gray-50 border p-3 rounded-xl"
        />
        <button
          onClick={addTrial}
          className="bg-black text-white px-6 rounded-xl font-bold"
        >
          Ekle
        </button>
      </div>
    </div>
  );
};

const QuestionsPool = ({ users, questions, setQuestions, currentUserKey }) => {
  const addQuestion = () => {
    const text = prompt('Soru?');
    if (text) setQuestions({ text, user: currentUserKey }, 'add');
  };
  return (
    <div className="bg-white p-6 rounded-[2rem] border-2 border-gray-200 shadow-xl h-full">
      <h3 className="font-black text-xl mb-4">Soru Havuzu</h3>
      <div className="space-y-3 flex-1 overflow-y-auto pr-2 max-h-[300px]">
        {questions.map((q) => (
          <div key={q.id} className="bg-gray-50 p-3 rounded-xl border">
            <span className="text-xs font-bold uppercase text-gray-400">
              {users[q.user]?.name}
            </span>
            <p className="font-bold text-sm">{q.text}</p>
          </div>
        ))}
      </div>
      <button
        onClick={addQuestion}
        className="w-full mt-4 py-3 border-2 border-dashed border-gray-300 rounded-xl font-bold"
      >
        Soru Ekle
      </button>
    </div>
  );
};

const FlashCards = () => {
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const cards = [
    {
      q: "Milli Edebiyat'ın kurucusu kimdir?",
      a: 'Ömer Seyfettin, Ziya Gökalp',
    },
    { q: 'Sinus 30 derece kaçtır?', a: '1/2' },
  ];
  return (
    <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-6 rounded-[2rem] text-white shadow-xl relative overflow-hidden h-full flex flex-col min-h-[300px]">
      <h3 className="font-black text-xl mb-4 flex items-center gap-2">
        <Brain /> Hafıza Düellosu
      </h3>
      <div
        onClick={() => setFlipped(!flipped)}
        className="flex-1 bg-white/10 backdrop-blur border-2 border-white/20 rounded-2xl flex items-center justify-center p-6 text-center cursor-pointer hover:bg-white/20 transition-all"
      >
        <p className="font-bold text-lg md:text-xl">
          {flipped ? cards[index].a : cards[index].q}
        </p>
        <p className="absolute bottom-4 text-xs opacity-60 uppercase tracking-widest">
          {flipped ? 'Cevap' : 'Soru'} (Çevir)
        </p>
      </div>
      <div className="flex justify-between mt-4">
        <button
          onClick={() => {
            setIndex((prev) => (prev - 1 + cards.length) % cards.length);
            setFlipped(false);
          }}
          className="p-2 bg-black/20 rounded-lg hover:bg-black/40"
        >
          <ArrowRight className="rotate-180" />
        </button>
        <span className="font-bold">
          {index + 1} / {cards.length}
        </span>
        <button
          onClick={() => {
            setIndex((prev) => (prev + 1) % cards.length);
            setFlipped(false);
          }}
          className="p-2 bg-black/20 rounded-lg hover:bg-black/40"
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
};

const WheelOfFate = () => {
  const [result, setResult] = useState(null);
  const spin = () => {
    setTimeout(() => setResult('Kuzene Kahve Ismarla ☕️'), 1000);
  };
  return (
    <div className="bg-purple-600 p-6 rounded-[2rem] text-white text-center">
      <h3 className="font-black text-xl mb-4">Kader Çarkı</h3>
      <div className="text-6xl mb-6">🎡</div>
      {result ? (
        <div className="bg-white text-purple-900 font-bold p-4 rounded-xl">
          {result}
        </div>
      ) : (
        <button
          onClick={spin}
          className="bg-white text-purple-900 px-8 py-3 rounded-full font-bold"
        >
          Çevir
        </button>
      )}
    </div>
  );
};

const UniversalChat = ({ currentUser, peerUser, messages, onSendMessage }) => {
  const [activeTab, setActiveTab] = useState('peer');
  const [input, setInput] = useState('');
  const [peerMessages, setPeerMessages] = useState([]);
  const [aiMessages, setAiMessages] = useState([
    { id: 1, text: `Selam ${currentUser.name}! Ben Gemini Koç.`, sender: 'ai' },
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    const q = query(
      collection(db, 'artifacts', appId, 'public', 'data', 'chat'),
      orderBy('createdAt', 'asc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPeerMessages(msgs);
      playSound('pop');
    });
    return () => unsubscribe();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    if (activeTab === 'peer') {
      onSendMessage(input);
    } else {
      const userMsg = { id: Date.now(), text: input, sender: 'user' };
      setAiMessages((prev) => [...prev, userMsg]);
      setAiLoading(true);
      const reply = await generateGeminiResponse(
        `Sen bir YKS koçusun. Öğrenci: ${currentUser.name}. Mesaj: ${input}.`
      );
      setAiMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: reply, sender: 'ai' },
      ]);
      setAiLoading(false);
    }
    setInput('');
  };

  useEffect(
    () => endRef.current?.scrollIntoView({ behavior: 'smooth' }),
    [activeTab === 'peer' ? peerMessages : aiMessages]
  );

  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl border-2 border-gray-100 h-[calc(100vh-140px)] flex flex-col overflow-hidden relative">
      <div className="bg-gray-50 p-2 flex gap-2 border-b">
        <button
          onClick={() => setActiveTab('peer')}
          className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'peer'
              ? 'bg-white shadow-md text-black'
              : 'text-gray-400'
          }`}
        >
          <div className="text-xl">{peerUser.avatar}</div> {peerUser.name}
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'ai'
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
              : 'text-gray-400'
          }`}
        >
          <Sparkles size={18} /> Gemini Koç
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
        {(activeTab === 'peer' ? peerMessages : aiMessages).map((m) => (
          <div
            key={m.id}
            className={`flex ${
              m.sender === 'user' || m.sender === currentUser.name
                ? 'justify-end'
                : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium ${
                m.sender === 'user' || m.sender === currentUser.name
                  ? 'bg-black text-white rounded-tr-none'
                  : 'bg-white border shadow-sm text-gray-700 rounded-tl-none'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {aiLoading && (
          <div className="text-xs text-gray-400 pl-4">Yazıyor...</div>
        )}{' '}
        <div ref={endRef}></div>
      </div>
      <div className="p-4 bg-white border-t flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 bg-gray-100 rounded-xl px-4 py-3 outline-none"
          placeholder="Mesaj..."
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white p-3 rounded-xl"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

const Sidebar = ({
  isOpen,
  setIsOpen,
  activeTab,
  setActiveTab,
  currentUser,
  onLogout,
  onOpenSettings,
  users,
  currentUserKey,
  currentTheme,
}) => {
  const otherUserKey = currentUserKey === 'ikra' ? 'ezel' : 'ikra';
  const peer = users[otherUserKey];
  const menuItems = [
    { id: 'dashboard', l: 'Bizim Odamız', i: Heart },
    { id: 'video', l: 'Görüntülü Sohbet', i: Video },
    { id: 'cinema', l: 'Sinema & Ekran', i: Film },
    { id: 'chat', l: 'Sohbet & AI', i: MessageCircle },
    { id: 'planner', l: 'Ortak Planlayıcı', i: Share2 },
    { id: 'my_tracker', l: 'Benim Programım', i: BookOpen },
    { id: 'cousin_tracker', l: 'Kuzenimin Programı', i: Star },
    { id: 'social', l: 'Sosyal & Depo', i: Ghost },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 z-20 bg-black/60 lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } border-r-4 flex flex-col ${currentTheme.sidebar} ${
          currentTheme.border
        }`}
      >
        <div className={`p-6 text-center border-b ${currentTheme.border}`}>
          <div className="text-6xl mb-2">{currentUser.avatar}</div>
          <h2 className="text-xl font-bold">{currentUser.name}</h2>
          <div className="mt-2 text-xs bg-white/10 px-2 py-1 rounded inline-block border border-white/20">
            {currentUser.studyMinutes || 0} dk
          </div>
        </div>

        {peer && <CousinStatus peerUser={peer} currentTheme={currentTheme} />}

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`flex items-center w-full gap-3 p-3 text-sm font-bold rounded-2xl transition-all ${
                activeTab === item.id
                  ? `${currentTheme.accent} text-white shadow-lg`
                  : 'hover:bg-white/10'
              }`}
            >
              <item.i size={18} />
              {item.l}
            </button>
          ))}
        </nav>
        <div className="p-4 space-y-2">
          <div className="flex gap-2">
            <button
              onClick={onOpenSettings}
              className="flex-1 bg-white/10 p-2 rounded-xl text-xs font-bold hover:bg-white/20"
            >
              <Settings className="inline mr-1" size={14} /> Ayarlar
            </button>
            <button
              onClick={onLogout}
              className="flex-1 bg-red-500/20 text-red-400 p-2 rounded-xl text-xs font-bold hover:bg-red-500/30"
            >
              <LogOut className="inline mr-1" size={14} /> Çıkış
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const PersonalProgram = ({ user, isMyProgram, onUpdateUser }) => {
  const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const [activeDay, setActiveDay] = useState('Pzt');
  const etutCount = user.dailyEtutCount || 0;
  const schedule = user.schedule || {};
  const handleEtutChange = (delta) => {
    onUpdateUser({ dailyEtutCount: Math.max(0, etutCount + delta) });
    if (delta > 0) playSound('success');
  };

  const triggerConfetti = () => {
    if (window.confetti)
      window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-white p-6 rounded-[2.5rem] flex justify-between items-center shadow-xl">
        <div>
          <h2 className="text-2xl font-black">
            {isMyProgram ? 'Bugünkü Hedefin' : `${user.name}'nın Hedefi`}
          </h2>
          <p className="text-gray-500 font-bold">Günlük Etüt</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleEtutChange(-1)}
            disabled={!isMyProgram}
            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-xl hover:bg-gray-200"
          >
            <Minus />
          </button>
          <div className="text-5xl font-black text-pink-500">{etutCount}</div>
          <button
            onClick={() => {
              handleEtutChange(1);
              triggerConfetti();
            }}
            disabled={!isMyProgram}
            className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-black text-xl"
          >
            <Plus />
          </button>
        </div>
      </div>
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl h-full">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => setActiveDay(d)}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black ${
                activeDay === d
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="bg-gray-50 p-6 rounded-3xl border-2 border-dashed border-gray-200">
          <textarea
            value={schedule[activeDay] || ''}
            onChange={(e) =>
              onUpdateUser({
                schedule: { ...schedule, [activeDay]: e.target.value },
              })
            }
            placeholder={isMyProgram ? 'Program gir...' : 'Boş'}
            disabled={!isMyProgram}
            className="w-full h-64 bg-transparent outline-none resize-none font-medium text-lg"
          />
        </div>
      </div>
    </div>
  );
};

const SharedPlanner = ({ subjects, toggleSubject, currentUserKey, users }) => {
  const [activeType, setActiveType] = useState('Tümü');
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const categories = ['Tümü', ...new Set(subjects.map((s) => s.category))];
  const filteredSubjects = subjects.filter(
    (sub) =>
      (activeType === 'Tümü' || sub.type === activeType) &&
      (activeCategory === 'Tümü' || sub.category === activeCategory)
  );
  const handleSummarize = async (e, topic) => {
    e.stopPropagation();
    const s = await generateGeminiResponse(
      `"${topic.name}" konusu hakkında 1 cümlelik bilgi ver.`
    );
    alert(`💡 Özet: ${s}`);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex gap-2">
          {['Tümü', 'TYT', 'AYT'].map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-6 py-2 rounded-full font-black text-sm border-2 ${
                activeType === type
                  ? 'bg-black text-white'
                  : 'bg-transparent text-gray-400'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold border ${
                activeCategory === cat
                  ? 'bg-pink-100 text-pink-700'
                  : 'bg-gray-50 text-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-20 overflow-y-auto">
        {filteredSubjects.map((sub) => {
          const isMeDone = (sub.completedBy || []).includes(currentUserKey);
          const isOtherDone = (sub.completedBy || []).includes(
            currentUserKey === 'ikra' ? 'ezel' : 'ikra'
          );
          const isGold = isMeDone && isOtherDone;
          return (
            <div
              key={sub.id}
              onClick={() => toggleSubject(sub.id)}
              className={`bg-white p-5 rounded-2xl border-2 cursor-pointer hover:-translate-y-1 ${
                isGold
                  ? 'border-yellow-400 shadow-lg'
                  : isMeDone
                  ? 'border-black'
                  : 'border-gray-100'
              }`}
            >
              <span className="absolute top-4 right-4 text-[9px] font-black uppercase text-gray-300">
                {sub.category}
              </span>
              <div>
                <div className="mb-3">
                  {isGold ? (
                    <Crown
                      size={24}
                      className="text-yellow-500 animate-bounce"
                    />
                  ) : isMeDone ? (
                    <CheckSquare size={24} className="text-black" />
                  ) : (
                    <div className="w-6 h-6 rounded-md border-2 border-gray-200"></div>
                  )}
                </div>
                <h3
                  className={`font-bold text-lg leading-tight ${
                    isMeDone ? 'text-black' : 'text-gray-500'
                  }`}
                >
                  {sub.name}
                </h3>
              </div>
              <div className="mt-4 space-y-2">
                <button
                  onClick={(e) => handleSummarize(e, sub)}
                  className="w-full py-2 bg-gray-50 text-gray-400 text-xs font-bold rounded-lg flex items-center justify-center gap-1 hover:bg-pink-50 hover:text-pink-600"
                >
                  <Sparkles size={12} /> Özetle
                </button>
                {isOtherDone && !isGold && (
                  <div className="flex items-center gap-1 text-[10px] text-gray-400">
                    <div className="w-4 h-4 rounded-full bg-gray-200 flex items-center justify-center grayscale text-[8px]">
                      {
                        users[currentUserKey === 'ikra' ? 'ezel' : 'ikra']
                          .avatar
                      }
                    </div>
                    Kuzenin bitirdi
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const VideoRoom = ({ currentUser, peerUser, onCall }) => {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const videoRef = useRef(null);
  useEffect(() => {
    if (cameraOn) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then((s) => {
          if (videoRef.current) videoRef.current.srcObject = s;
        })
        .catch((e) => setCameraOn(false));
    }
  }, [cameraOn]);
  return (
    <div className="h-full flex flex-col gap-4 animate-in fade-in">
      <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-sm">
        <h2 className="text-xl font-black">Canlı Oda 📹</h2>
        <button
          onClick={() => {
            onCall();
            playSound('ring');
            alert('Aranıyor...');
          }}
          className="bg-green-500 text-white px-6 py-2 rounded-xl font-bold flex gap-2"
        >
          <PhoneCall size={18} /> Çaldır
        </button>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[400px]">
        <div className="relative bg-black rounded-[2.5rem] overflow-hidden border-4 border-pink-500">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover transform scale-x-[-1] ${
              !cameraOn ? 'hidden' : ''
            }`}
          />
          {!cameraOn && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold">
              Kamera Kapalı
            </div>
          )}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
            <button
              onClick={() => setMicOn(!micOn)}
              className="p-3 bg-white rounded-full"
            >
              {micOn ? <Mic /> : <MicOff />}
            </button>
            <button
              onClick={() => setCameraOn(!cameraOn)}
              className="p-3 bg-white rounded-full"
            >
              {cameraOn ? <Camera /> : <CameraOff />}
            </button>
          </div>
        </div>
        <div className="relative bg-gray-900 rounded-[2.5rem] flex items-center justify-center text-gray-500">
          <p>{peerUser.name} bekleniyor...</p>
        </div>
      </div>
    </div>
  );
};

// 12. CountdownTimer
const CountdownTimer = ({ currentTheme }) => {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilYKS());
  useEffect(() => {
    const i = setInterval(() => setTimeLeft(getTimeUntilYKS()), 60000);
    return () => clearInterval(i);
  }, []);
  return (
    <div
      className={`p-6 rounded-[2.5rem] shadow-2xl flex items-center justify-between relative overflow-hidden group ${currentTheme.sidebar} ${currentTheme.border} border-2`}
    >
      <div className="z-10">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-80">
          YKS 2026 HEDEFİNE KALAN
        </h3>
        <div className="flex gap-4 items-baseline">
          <div className="text-4xl font-black">
            {timeLeft.days}
            <span className="text-xs ml-1 opacity-60">GÜN</span>
          </div>
          <div className="text-4xl font-black">
            {timeLeft.hours}
            <span className="text-xs ml-1 opacity-60">SAAT</span>
          </div>
        </div>
      </div>
      <Target
        size={80}
        className="absolute -right-4 -bottom-4 opacity-20 transform -rotate-12 group-hover:rotate-0 transition-transform duration-500"
      />
    </div>
  );
};

const Dashboard = ({
  users,
  currentUserKey,
  notes,
  setNotes,
  isNightMode,
  updateUserPoke,
  updateSharedHealth,
  sharedHealth,
  updateStatus,
  updateStudyTime,
  currentTheme,
}) => {
  const [isPomodoroActive, setIsPomodoroActive] = useState(false);
  const addNote = (text) => {
    if (text.trim()) setNotes(text, 'add');
  };
  const deleteNote = (id) => setNotes(id, 'delete');

  return (
    <div className="space-y-8 animate-in fade-in">
      <CountdownTimer currentTheme={currentTheme} />
      <div
        className={`p-4 rounded-3xl shadow-lg border-4 ${currentTheme.card} ${currentTheme.border}`}
      >
        <div className={`flex justify-between font-black ${currentTheme.text}`}>
          <div>KUZEN SİNERJİSİ</div>
          <div>{sharedHealth}%</div>
        </div>
        <div className="w-full h-6 bg-gray-200 rounded-full border-2 overflow-hidden">
          <div
            className={`h-full ${currentTheme.accent} transition-all duration-1000`}
            style={{ width: `${sharedHealth}%` }}
          ></div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VirtualRoom
          users={users}
          currentUserKey={currentUserKey}
          onPoke={updateUserPoke}
          onUpdateStatus={updateStatus}
          currentTheme={currentTheme}
        />
        <div
          className={`p-6 rounded-[2.5rem] border-2 flex flex-col justify-center ${currentTheme.card} ${currentTheme.border}`}
        >
          <h3 className={`font-black text-lg mb-2 ${currentTheme.text}`}>
            GÜNLÜK YEMİN
          </h3>
          <input
            className="w-full bg-black/5 p-3 rounded-xl font-bold outline-none"
            placeholder="Bugün en önemli hedefin ne?"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Pomodoro
          isRunning={isPomodoroActive}
          setIsRunning={(val) => {
            setIsPomodoroActive(val);
            updateStatus(val ? 'focus' : 'break');
          }}
          currentUserKey={currentUserKey}
          updateStudyTime={updateStudyTime}
          currentTheme={currentTheme}
        />
      </div>
      <StickyWall
        notes={notes}
        onAddNote={addNote}
        onDeleteNote={deleteNote}
        currentTheme={currentTheme}
      />
    </div>
  );
};

const SocialHub = ({
  currentUserKey,
  users,
  trials,
  setTrials,
  questions,
  setQuestions,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in">
      <div className="space-y-6">
        <TrialTracker trials={trials} setTrials={setTrials} />
        <QuestionsPool
          users={users}
          questions={questions}
          setQuestions={setQuestions}
          currentUserKey={currentUserKey}
        />
      </div>
      <div className="space-y-6">
        <FlashCards />
      </div>
      <div className="space-y-6">
        <WheelOfFate />
      </div>
    </div>
  );
};

const CinemaPage = ({ photos, setPhotos, users, currentUserKey }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in">
    <PhotoWall
      photos={photos}
      setPhotos={setPhotos}
      currentUser={users[currentUserKey]}
    />
    <div className="bg-gray-900 p-6 rounded-[2rem] text-white flex items-center justify-between border-4 border-gray-800">
      <div>
        <h3 className="font-black text-xl">Film Gecesi</h3>
      </div>
      <div className="bg-black/50 p-4 rounded-2xl border-2 border-red-500/50">
        <Lock className="text-red-500 mb-1" />
        <span className="text-[10px] font-bold text-red-500">KİLİTLİ</span>
      </div>
    </div>
  </div>
);

// --- MAIN APP ---
export default function App() {
  const DEFAULT_USERS = {
    ikra: {
      name: 'İkra',
      target: 'Tıp',
      password: '',
      color: 'bg-orange-100',
      avatar: '🦊',
      mood: 'chill',
      studyMinutes: 120,
      dailyEtutCount: 0,
      schedule: {},
      status: 'online',
      lastSeenTab: 'dashboard',
    },
    ezel: {
      name: 'Ezel',
      target: 'Hukuk',
      password: '',
      color: 'bg-white',
      avatar: '🐼',
      mood: 'chill',
      studyMinutes: 95,
      dailyEtutCount: 0,
      schedule: {},
      status: 'online',
      lastSeenTab: 'dashboard',
    },
  };

  const [users, setUsers] = useState(
    () => JSON.parse(localStorage.getItem('cg_v21_users')) || DEFAULT_USERS
  );
  const [subjects, setSubjects] = useState(
    () =>
      JSON.parse(localStorage.getItem('cg_v21_subjects')) ||
      FULL_CURRICULUM.map((s) => ({ ...s, completedBy: [], summary: null }))
  );
  const [notes, setNotes] = useState(
    () => JSON.parse(localStorage.getItem('cg_v21_notes')) || []
  );
  const [photos, setPhotos] = useState(
    () => JSON.parse(localStorage.getItem('cg_v21_photos')) || []
  );
  const [peerMessages, setPeerMessages] = useState(
    () => JSON.parse(localStorage.getItem('cg_v21_peer_messages')) || []
  );
  const [trials, setTrials] = useState(
    () => JSON.parse(localStorage.getItem('cg_v21_trials')) || []
  );
  const [questions, setQuestions] = useState(
    () => JSON.parse(localStorage.getItem('cg_v21_questions')) || []
  );
  const [themeColor, setThemeColor] = useState(
    () => localStorage.getItem('cg_theme') || 'pink'
  );
  const [sharedHealth, setSharedHealth] = useState(100);
  const [wallpaper, setWallpaper] = useState(() =>
    localStorage.getItem('cg_wallpaper')
  );
  const [currentUserKey, setCurrentUserKey] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // LIVE STATUS UPDATE
  useEffect(() => {
    if (currentUserKey) {
      updateUserData(currentUserKey, {
        lastSeenTab: activeTab,
        lastActive: Date.now(),
      });
    }
  }, [activeTab, currentUserKey]);

  useEffect(() => {
    // Add confetti
    const script = document.createElement('script');
    script.src =
      'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
    document.body.appendChild(script);

    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };
    initAuth();

    const unsubUsers = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'users'),
      (snap) => {
        const u = {};
        snap.forEach((d) => (u[d.id] = d.data()));
        setUsers((prev) => ({ ...prev, ...u }));
      }
    );
    const unsubSubjects = onSnapshot(
      doc(db, 'artifacts', appId, 'public', 'curriculum'),
      (docSnap) => {
        if (docSnap.exists()) setSubjects(docSnap.data().items);
        else
          setDoc(doc(db, 'artifacts', appId, 'public', 'curriculum'), {
            items: FULL_CURRICULUM,
          });
      }
    );
    const unsubNotes = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'notes'),
      (snap) => setNotes(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsubPhotos = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'photos'),
      (snap) => setPhotos(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsubTrials = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'trials'),
      (snap) => setTrials(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsubQuestions = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'questions'),
      (snap) => setQuestions(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    return () => {
      unsubUsers();
      unsubSubjects();
      unsubNotes();
      unsubPhotos();
      unsubTrials();
      unsubQuestions();
    };
  }, []);

  const updateUserData = (key, data) =>
    updateDoc(
      doc(db, 'artifacts', appId, 'public', 'data', 'users', key),
      data
    );
  const toggleSubject = async (id) => {
    const sub = subjects.find((s) => s.id === id);
    if (!sub) return;
    const completedBy = sub.completedBy || [];
    const newCompletedBy = completedBy.includes(currentUserKey)
      ? completedBy.filter((u) => u !== currentUserKey)
      : [...completedBy, currentUserKey];
    const newSubjects = subjects.map((s) =>
      s.id === id ? { ...s, completedBy: newCompletedBy } : s
    );
    setSubjects(newSubjects);
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'curriculum'), {
      items: newSubjects,
    });
    if (!completedBy.includes(currentUserKey)) {
      playSound('success');
      if (window.confetti)
        window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      setSharedHealth(Math.min(100, sharedHealth + 5));
    }
  };
  const updateUserStudyTime = (minutes) => {
    updateUserData(currentUserKey, {
      studyMinutes: (users[currentUserKey].studyMinutes || 0) + minutes,
    });
  };
  const handlePhotoUpload = (base64) =>
    addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'photos'), {
      url: base64,
      user: users[currentUserKey].name,
      createdAt: Date.now(),
    });
  const handleNoteAction = (data, type) => {
    if (type === 'delete')
      deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'notes', data));
    else
      addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'notes'), {
        text: data,
        author: users[currentUserKey].name,
        color: 'bg-yellow-200',
        createdAt: Date.now(),
      });
  };
  const handleTrialAction = (data, type) => {
    if (type === 'add')
      addDoc(
        collection(db, 'artifacts', appId, 'public', 'data', 'trials'),
        data
      );
  };
  const handleQuestionAction = (data, type) => {
    if (type === 'add')
      addDoc(
        collection(db, 'artifacts', appId, 'public', 'data', 'questions'),
        data
      );
  };
  const handleSendMessage = async (text) => {
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'chat'), {
      text,
      sender: users[currentUserKey].name,
      senderKey: currentUserKey,
      createdAt: Date.now(),
    });
  };

  const currentTheme = THEMES[themeColor] || THEMES.pink;

  if (!currentUserKey)
    return Object.keys(users).length > 0 ? (
      <LoginScreen users={users} onLogin={setCurrentUserKey} />
    ) : (
      <div className="h-screen bg-black flex items-center justify-center text-white">
        <Loader2 className="animate-spin" />
      </div>
    );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            users={users}
            currentUserKey={currentUserKey}
            notes={notes}
            setNotes={handleNoteAction}
            updateUserPoke={() =>
              updateUserData(currentUserKey === 'ikra' ? 'ezel' : 'ikra', {
                lastPoked: Date.now(),
              })
            }
            sharedHealth={sharedHealth}
            updateSharedHealth={setSharedHealth}
            updateStatus={(s) => updateUserData(currentUserKey, { status: s })}
            updateStudyTime={updateUserStudyTime}
            currentTheme={currentTheme}
          />
        );
      case 'video':
        return (
          <VideoRoom
            currentUser={users[currentUserKey]}
            peerUser={users[currentUserKey === 'ikra' ? 'ezel' : 'ikra']}
            onCall={() =>
              updateUserData(currentUserKey === 'ikra' ? 'ezel' : 'ikra', {
                incomingCall: Date.now(),
              })
            }
          />
        );
      case 'planner':
        return (
          <SharedPlanner
            subjects={subjects}
            toggleSubject={toggleSubject}
            currentUserKey={currentUserKey}
            users={users}
          />
        );
      case 'cinema':
        return (
          <CinemaPage
            photos={photos}
            setPhotos={handlePhotoUpload}
            users={users}
            currentUserKey={currentUserKey}
          />
        );
      case 'chat':
        return (
          <UniversalChat
            currentUser={users[currentUserKey]}
            peerUser={users[currentUserKey === 'ikra' ? 'ezel' : 'ikra']}
            messages={peerMessages}
            onSendMessage={handleSendMessage}
          />
        );
      case 'my_tracker':
        return (
          <PersonalProgram
            user={users[currentUserKey]}
            isMyProgram={true}
            onUpdateUser={(d) => updateUserData(currentUserKey, d)}
          />
        );
      case 'cousin_tracker':
        return (
          <PersonalProgram
            user={users[currentUserKey === 'ikra' ? 'ezel' : 'ikra']}
            isMyProgram={false}
            onUpdateUser={() => {}}
          />
        );
      case 'social':
        return (
          <SocialHub
            currentUserKey={currentUserKey}
            users={users}
            trials={trials}
            setTrials={handleTrialAction}
            questions={questions}
            setQuestions={handleQuestionAction}
          />
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-400">
            Yükleniyor...
          </div>
        );
    }
  };

  return (
    <div
      className={`flex h-screen ${currentTheme.main} ${currentTheme.text} transition-all duration-700 relative`}
    >
      {wallpaper && (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-30 pointer-events-none"
          style={{ backgroundImage: `url(${wallpaper})` }}
        />
      )}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        user={users[currentUserKey]}
        onUpdateUser={(d) => updateUserData(currentUserKey, d)}
        themeColor={themeColor}
        onUpdateTheme={setThemeColor}
        onResetData={() => {
          localStorage.clear();
          window.location.reload();
        }}
        setWallpaper={setWallpaper}
      />
      <header className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(true)}
          className="bg-black text-white p-3 rounded-xl shadow-lg"
        >
          <Menu />
        </button>
      </header>
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={users[currentUserKey]}
        onLogout={() => setCurrentUserKey(null)}
        onOpenSettings={() => setSettingsOpen(true)}
        users={users}
        currentUserKey={currentUserKey}
        currentTheme={currentTheme}
      />
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-20 lg:pt-8 scroll-smooth z-10">
        <div className="max-w-6xl mx-auto pb-10 h-full">{renderContent()}</div>
      </main>
    </div>
  );
}

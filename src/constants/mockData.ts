import { Category, Product } from "../types";

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Fruits & Veg', icon: 'nutrition', color: 'bg-instora-green/10' },
  { id: '2', name: 'Dairy & Eggs', icon: 'egg', color: 'bg-instora-amber/10' },
  { id: '3', name: 'Frozen', icon: 'icecream', color: 'bg-blue-100' },
  { id: '4', name: 'Bakery', icon: 'bakery_dining', color: 'bg-red-100' },
  { id: '5', name: 'Snacks', icon: 'restaurant', color: 'bg-slate-200' },
  { id: '6', name: 'Drinks', icon: 'coffee', color: 'bg-indigo-100' },
  { id: '7', name: 'Cleaning', icon: 'soap', color: 'bg-emerald-100' },
  { id: '8', name: 'Pet Care', icon: 'pets', color: 'bg-orange-100' },
];

export const FLASH_DEALS: Product[] = [
  { id: 'p1', name: 'Gala Apples (4-Pack)', weight: '400g', price: 4.50, originalPrice: 6.45, discount: '-30%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_-kGctXEzCHCPhY0jYh1AUG7qHDUMfukfdQuZTihoO81Ngkx8k9hhpZB7g_0XM4iTSopZRHln_iKEfFvxi5LFhzvB3QdBNR9sOk5TFk2MsZc7hrk59IwU9UGvNWBEhrzrh4uzi7SGkHlVZ66m4wnxTJIpmQF4x0Ap2nAw2z7iNNRGSGc6C2vQaVABKBSYIuS95V3kzlvpPTGGRuQfRyZ55D9oz4KA8O82hRuqUkwlj20qh_jj7oxCVJru72H6KdhIdQCRDzAzlgQG' },
  { id: 'p2', name: 'Whole Farm Milk 1L', weight: '1L', price: 2.10, originalPrice: 2.50, discount: '-15%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe_auw0YHOb6bO0_dOmUQe2Iqun0s1oGitze2fCP-LwfVbIoEKTxOCGR_Xg7nnGu49cauFzHAfRWUsCAA-wTW__9mP0RTAvpVNVb5mR2VToQxJ6e6cJAqQVoc1hlwGaikD6FRgZNPdujyIiGBHv3fOzFnYIAzmSQGn_gkedQs26O8gBc0SWnXG1GyBU3fXuOYccVHFUCYQdaTPCaR6B9p74sy8G5W5fojBQSSdf6ZMYFHrP2hnSEpMOwDLKLCYWvyZH_r3GIHiKFXt' },
  { id: 'p3', name: 'Artisan Sea Salt', weight: '200g', price: 3.00, originalPrice: 6.00, discount: '-50%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxw9O4fqBUsXDqARJtsr-2VoG43c9YyITWpWiJk6YXi18CfcS0UFrINYsMpfw0fpxapdqUp9BHFYk3DfgM2PzKTtnVkhbNzeMq6NQDlVt4Kvysc9ID3fhMpOmpq4Zlru_stYmPcS8kbUlw6zZLh0p_W4WvWefpZF1Wn_HY-84tgzxcKTwkIpj_bqhYXFcmwIJdA4A-hzJdvsQd1oG5ZYMLteEAqL1crG_T5-crXN6aC6vYBanWWi_XOrxH1gs8eOIGqZOX2BLiy9EL' },
];

export const AI_RECOMMENDATIONS: Product[] = [
  { id: 'ai1', name: 'Nutri Soya Chunks', weight: '500g', price: 4.50, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbao3SiXGFUGRO1RxM1dslrUZPERTYmcMwvPjfaUkSKF1MK7znepiTb2uwPMfX5cgEz8PwWUG6UPMMUSwtcyKB0pta9DExy8l9PLDmg_C9qnlYNpIBF8JuAsRPxV5pzVMwsHoUIzdKm_UkBTWGtn_A2eJ1M-BqXo5b5a2J8GfuLgLp7Vz8EJKEpaGznZ6IO84IsBEry8tyHrNcSdHB1iigAteHqnMiaMFNQsgTnU3cxO99jW10SlMVIqzXPP4aLm6QxDnvtsoQdgM6' },
  { id: 'ai2', name: 'Organic Paneer', weight: '200g', price: 3.20, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_magTnIWaIBXxNALCRCUUohXGC5wBXznTGPM50MRPqsOoEbgpQsAcxeRzGZFCuTXKc6TXJ4F0cCZb7fLxS4OKQCddgdCm1rjlcUSs5PXoekVVUKajdDhXiI-k5eOus4XmmcoZlvk5LabDmkwPlRuZ95Kih3w99HM2weoPC-0ilXOkA-4872lJTGVOROrdhLEo1EMHljVZOrIOSTeDznmsgg2qZoMZR-ihovP8znRqLas6LC-HFvVjSsU7eXgbfWt3tfnwmoxzlmy_' },
];

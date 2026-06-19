import { Component, OnInit } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  totalFlips: number = 0;
  currentStreak: number = 0;
  bestStreak: number = 0;
  isFlipping: boolean = false;
  flipResult: 'idle' | 'success' | 'fail' = 'idle';
  showIntro: boolean = true;

  constructor() {}

  ngOnInit() {
    const savedBest = localStorage.getItem('bottleFlipBest');
    if (savedBest) { this.bestStreak = parseInt(savedBest, 10); }
  }

playLandingSound(isSuccess: boolean) {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'square'; 
      
      // Frekuensi suara (Takk)
      oscillator.frequency.setValueAtTime(isSuccess ? 180 : 120, audioCtx.currentTime);
      
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      console.error('Audio Error:', e);
    }
  }

  // 2. FUNGSI GETAR (Haptic)
  async triggerHaptic() {
    try {
      await Haptics.impact({ style: ImpactStyle.Medium });
    } catch (e) {
    }
  }

  throwBottle() {
    if (this.isFlipping) return;

    this.isFlipping = true;
    this.totalFlips++;

    const isSuccess = Math.random() >= 0.5;
    this.flipResult = isSuccess ? 'success' : 'fail';

    // TRIGGER EFEK: Muncul di 900ms (pas botol nyentuh lantai secara visual)
    setTimeout(() => {
      this.playLandingSound(isSuccess);
      this.triggerHaptic();
    }, 900);

    // SELESAI ANIMASI: Update Score
    setTimeout(() => {
      this.isFlipping = false;
      
      if (isSuccess) {
        this.currentStreak++;
        if (this.currentStreak > this.bestStreak) {
          this.bestStreak = this.currentStreak;
          localStorage.setItem('bottleFlipBest', this.bestStreak.toString());
        }
      } else {
        this.currentStreak = 0;
      }
    }, 1000);
  }

  resetGame() {
    this.currentStreak = 0;
    this.totalFlips = 0;
    this.flipResult = 'idle';
    this.isFlipping = false;
  }

  // Buat fungsi untuk menutup intro
  closeIntro() {
    this.showIntro = false;
  }
}


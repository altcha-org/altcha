import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (เว็บไซต์ทางการ เปิดในแท็บใหม่)',
	enterCode: 'ป้อนรหัส',
	enterCodeAria: 'ป้อนรหัสจากรูปภาพ กด Space เพื่อฟังรหัส',
	error: 'การตรวจสอบล้มเหลว กรุณาลองอีกครั้งภายหลัง',
	expired: 'การตรวจสอบหมดอายุ กรุณาลองใหม่',
	footer:
		'ป้องกันโดย <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (เว็บไซต์ทางการ เปิดในแท็บใหม่)">ALTCHA</a>',
	getAudioChallenge: 'เล่นเสียงรหัส',
	label: 'ฉันไม่ใช่บอท',
	loading: 'กำลังโหลด...',
	reload: 'รับรหัสใหม่',
	verify: 'ตรวจสอบ',
	verificationRequired: 'จำเป็นต้องตรวจสอบ!',
	verified: 'ตรวจสอบแล้ว',
	verifying: 'กำลังตรวจสอบ...',
	waitAlert: 'กำลังตรวจสอบ... กรุณารอ',
	cancel: 'ยกเลิก',
	close: 'ปิดหน้าต่างการยืนยัน',
	audioError: 'ไม่สามารถเล่นเสียงได้ รับรหัสใหม่เพื่อลองอีกครั้ง',
	codeImageAlt: 'รูปภาพ CAPTCHA ของรหัสที่ต้องป้อน',
	enterCodeFromImage: 'เพื่อยืนยันว่าคุณไม่ใช่บอท โปรดป้อนรหัสจากรูปภาพด้านล่าง'
};

globalThis.$altcha.i18n.set('th', i18n);

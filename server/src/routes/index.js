import { Router } from 'express';
import { getDbMode } from '../config/db.js';
import { isEmailConfigured } from '../config/mailer.js';
import demoRoutes from './demo.routes.js';
import contactRoutes from './contact.routes.js';
import careerRoutes from './career.routes.js';
import adminRoutes from './admin.routes.js';
import { AdminController } from '../controllers/admin.controller.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    status: 'ok',
    database: getDbMode(),
    smtpConfigured: isEmailConfigured(),
    timestamp: new Date().toISOString(),
  });
});

router.use('/demos', demoRoutes);
router.use('/contacts', contactRoutes);
router.use('/careers', careerRoutes);
router.use('/admin', adminRoutes);
router.get('/public/cms', AdminController.publicCms);

export default router;

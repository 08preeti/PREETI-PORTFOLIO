import { Router } from 'express';
import healthRoutes from './health.routes.js';
import portfolioRoutes from './portfolio.routes.js';
import contactRoutes from './contact.routes.js';
import authRoutes from './auth.routes.js';
import adminRoutes from './admin.routes.js';

const apiRouter = Router();

apiRouter.use('/health', healthRoutes);
apiRouter.use('/portfolio', portfolioRoutes);
apiRouter.use('/contact', contactRoutes);
apiRouter.use('/auth', authRoutes);
apiRouter.use('/admin', adminRoutes);

export default apiRouter;

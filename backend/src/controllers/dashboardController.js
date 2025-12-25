import User from '../models/User.js';
import Video from '../models/Video.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const organization = req.organization;
    const userId = req.user.id;

    const totalVideos = await Video.countDocuments({
      uploadedBy: userId,
      organization
    });

    const processingVideos = await Video.countDocuments({
      uploadedBy: userId,
      organization,
      status: { $in: ['uploading', 'processing'] }
    });

    const completedVideos = await Video.countDocuments({
      uploadedBy: userId,
      organization,
      status: 'completed'
    });

    const flaggedVideos = await Video.countDocuments({
      uploadedBy: userId,
      organization,
      'sensitivityAnalysis.result': 'flagged'
    });

    const safeVideos = await Video.countDocuments({
      uploadedBy: userId,
      organization,
      'sensitivityAnalysis.result': 'safe'
    });

    const totalStorage = await Video.aggregate([
      {
        $match: {
          uploadedBy: userId,
          organization
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$fileSize' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalVideos,
        processingVideos,
        completedVideos,
        flaggedVideos,
        safeVideos,
        totalStorage: totalStorage[0]?.total || 0
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getUserList = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admins can view user list'
      });
    }

    const users = await User.find({ organization: req.organization })
      .select('-password')
      .limit(50);

    res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admins can update user roles'
      });
    }

    const { role } = req.body;
    if (!['viewer', 'editor', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User role updated successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

import mongoose from 'mongoose'

const fileSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true },
    storageKey: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      default: null,
      index: true,
    },
  },
  { timestamps: true }
)

fileSchema.index({ uploadedBy: 1, createdAt: -1 })

export default mongoose.model('File', fileSchema)

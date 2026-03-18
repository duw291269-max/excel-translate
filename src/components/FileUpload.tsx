import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface FileWithPreview extends File {
  preview: string;
}

export default function FileUpload() {
  const [file, setFile] = useState<FileWithPreview | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFile({
          ...file,
          preview: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024, // 50MB
  });

  const handleUpload = async () => {
    if (!file) return;
    
    setIsUploading(true);
    try {
      // 这里将添加实际的文件处理逻辑
      console.log('Uploading file:', file.name);
      await new Promise(resolve => setTimeout(resolve, 2000)); // 模拟上传
      alert('文件上传成功！');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('文件上传失败！');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Excel 翻译工具
        </h1>
        <p className="text-gray-600">
          上传 Excel 文件，自动翻译内容并处理图片中的文字
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        {!file ? (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <div className="space-y-4">
              <div className="text-6xl">📊</div>
              <div>
                <p className="text-xl font-medium text-gray-900">
                  {isDragActive ? '拖拽文件到这里' : '拖拽 Excel 文件到这里'}
                </p>
                <p className="text-gray-500 mt-2">
                  或者点击选择文件
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  支持 .xlsx, .xls 格式，最大 50MB
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-4xl">📄</div>
                <div>
                  <p className="font-medium text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-medium text-gray-900 mb-3">文件预览</h3>
              <div className="text-center text-gray-500 py-8">
                <p className="mb-2">📊 Excel 文件预览</p>
                <p className="text-sm">文件已上传，准备处理...</p>
              </div>
            </div>

            <div className="border rounded-lg p-4 bg-blue-50">
              <h3 className="font-medium text-blue-900 mb-3">处理选项</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">翻译单元格内容</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">识别图片中的文字并翻译</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">保持原格式</span>
                </label>
              </div>
            </div>

            <button
              onClick={handleUpload}
              disabled={isUploading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
            >
              {isUploading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>处理中...</span>
                </div>
              ) : (
                '开始翻译'
              )}
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl mb-3">📝</div>
          <h3 className="font-medium text-gray-900 mb-2">内容翻译</h3>
          <p className="text-sm text-gray-600">
            自动翻译 Excel 中的文本内容，支持中英文互译
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl mb-3">🖼️</div>
          <h3 className="font-medium text-gray-900 mb-2">图片识别</h3>
          <p className="text-sm text-gray-600">
            识别图片中的文字并翻译，支持多种图片格式
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl mb-3">📋</div>
          <h3 className="font-medium text-gray-900 mb-2">格式保持</h3>
          <p className="text-sm text-gray-600">
            保持原 Excel 的格式和布局，确保翻译结果美观
          </p>
        </div>
      </div>
    </div>
  );
}
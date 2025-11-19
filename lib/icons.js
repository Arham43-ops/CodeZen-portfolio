import {
    HiOutlinePencilAlt,
    HiOutlineCode,
    HiOutlineSparkles,
    HiOutlineDocumentText
} from 'react-icons/hi';

export const getIcon = (iconName) => {
    const icons = {
        HiPaintBrush: HiOutlinePencilAlt,
        HiCode: HiOutlineCode,
        HiSparkles: HiOutlineSparkles,
        HiDocumentText: HiOutlineDocumentText
    }
    return icons[iconName] || HiOutlinePencilAlt
};
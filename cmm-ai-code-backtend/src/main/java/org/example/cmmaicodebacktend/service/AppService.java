package org.example.cmmaicodebacktend.service;

import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.core.service.IService;
import org.example.cmmaicodebacktend.model.dto.app.AppQueryRequest;
import org.example.cmmaicodebacktend.model.entity.App;
import org.example.cmmaicodebacktend.model.entity.User;
import org.example.cmmaicodebacktend.model.vo.AppVO;
import reactor.core.publisher.Flux;

import java.io.Serializable;
import java.util.List;

/**
 * 应用 服务层。
 *
 * @author HP
 */
public interface AppService extends IService<App> {
    /**
     * 获取AppVO
     * @param app
     * @return
     */
    public AppVO getAppVO(App app);


    /**
     * 构造查询条件
     * @param appQueryRequest
     * @return
     */
    public QueryWrapper getQueryWrapper(AppQueryRequest appQueryRequest);

    /**
     * 获取AppVO列表
     * @param appList
     * @return
     */
    public List<AppVO> getAppVOList(List<App> appList);

    /**
     * AI生成代码
     * @param message
     * @param loginUser
     * @return
     */
    public Flux<String> Code(Long appId,String message, User loginUser);

    /**
     * 应用部署服务
     * @param appId
     * @param loginUser
     * @return
     */
    public String deployApp(Long appId,User loginUser);

    /**
     * 删除应用时关联删除对话历史
     * @param id
     * @return
     */
    public boolean removeById(Serializable id);
}
